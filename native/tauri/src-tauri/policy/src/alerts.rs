//! Alerts with the window closed (Decision #042): the rules for what the app asks, what it believes
//! and what it shows.
//!
//! The app never reads the site's cookies or makes its own web requests for this. Every few minutes
//! it runs a short script inside its own signed-in window that asks `/api/notifications/recent`
//! exactly as the header bell asks its endpoint, then reads the answer back. So the session, and
//! the cookie refresh that keeps a "Remember me" person signed in, stay entirely the web view's
//! business, and the site gets no way to call into the app (Decision #039 still holds).
//!
//! Everything that comes back is treated as untrusted text: ids are checked, text is stripped of
//! control characters and shortened, and at most three notifications are shown at once. These are
//! pure functions with ordinary tests (`cargo test -p world-vitality-policy`).

use std::collections::HashSet;

use serde::{Deserialize, Serialize};
use url::Url;

/// The page the app asks, relative to the site. A test below checks the route exists and sits
/// under the site middleware's match, which is what refreshes an expired session.
pub const ALERTS_PATH: &str = "/api/notifications/recent";

/// The names of the site's sign-in cookies (apps/web/lib/constants.ts; a test reads that file).
/// The app only checks that one of them is present, to know whether a person is signed in; it
/// never reads their values.
pub const SESSION_COOKIES: [&str; 2] = ["wv_session", "wv_refresh"];

/// Added by the "Start when I sign in" entry so the app opens in the tray instead of in front of
/// whatever the person is doing.
pub const BACKGROUND_FLAG: &str = "--background";

/// How often the app asks while it runs in the background (the header bell asks every five).
pub const POLL_EVERY_SECONDS: u64 = 5 * 60;
/// The first ask after the app starts.
pub const FIRST_POLL_AFTER_SECONDS: u64 = 20;

/// A notification older than this when the app first sees it is remembered but not shown: it was
/// already old, and a system notification for it would be noise (or, after a night with the
/// computer off, hours late and misleading).
pub const SHOW_IF_NEWER_THAN_SECONDS: u64 = 6 * 60 * 60;
/// The most notifications shown at once; the rest are mentioned in the text.
pub const MAX_SHOWN_AT_ONCE: usize = 3;
/// How many shown ids are remembered (so a restart does not show them again).
pub const MAX_REMEMBERED: usize = 200;
/// After a "No" to running in the background, ask again after this long.
pub const ASK_AGAIN_AFTER_SECONDS: u64 = 30 * 24 * 60 * 60;

const TITLE_MAX_CHARS: usize = 100;
const BODY_MAX_CHARS: usize = 200;
const ID_MAX_CHARS: usize = 128;
const MAX_ITEMS_READ: usize = 10;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Tier {
    Critical,
    Alert,
}

/// One notification the site says is worth a system notification.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Alert {
    pub id: String,
    pub tier: Tier,
    pub title: String,
    pub body: Option<String>,
    pub age_seconds: u64,
}

/// What reading the answer back gave.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Poll {
    /// The question has not been answered yet; read again shortly.
    Pending,
    /// Nobody is signed in (or the session ended).
    SignedOut,
    /// The window is not showing the site (offline page, an error page): nothing was asked.
    WrongPage,
    /// The site could not be reached or did not make sense. Say nothing; try again next time.
    Failed,
    Alerts(Vec<Alert>),
}

/// The script that asks the site, run in the window. It stores the answer in a variable of the
/// page; `read_script` fetches it. Two steps, so the page is never frozen waiting for the network.
/// Only runs when the window is showing the site itself (`location.origin` is checked), so it can
/// never send the site's cookies anywhere else.
pub fn start_script(app_url: &Url) -> String {
    let origin = app_url.origin().ascii_serialization();
    // A JSON string is a valid JavaScript string literal, so no character in the address can end it.
    let origin_literal = serde_json::to_string(&origin).expect("a string always serializes");
    let path_literal = serde_json::to_string(ALERTS_PATH).expect("a string always serializes");
    format!(
        r#"(function () {{
  try {{
    if (location.origin !== {origin_literal}) {{ window.__wvAlerts = {{ s: 'wrong-page' }}; return; }}
    var id = Date.now();
    var state = {{ s: 'pending', id: id }};
    window.__wvAlerts = state;
    var controller = new AbortController();
    var timer = setTimeout(function () {{ controller.abort(); }}, 20000);
    fetch({path_literal}, {{
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {{ Accept: 'application/json' }},
      signal: controller.signal
    }})
      .then(function (r) {{ return r.ok ? r.text() : Promise.reject(r.status); }})
      .then(function (t) {{ clearTimeout(timer); if (window.__wvAlerts === state) window.__wvAlerts = {{ s: 'ok', id: id, body: t }}; }})
      .catch(function () {{ clearTimeout(timer); if (window.__wvAlerts === state) window.__wvAlerts = {{ s: 'failed', id: id }}; }});
  }} catch (e) {{
    window.__wvAlerts = {{ s: 'failed' }};
  }}
}})();"#
    )
}

/// The script that reads the answer back. Its result is a JSON object (or `null`).
pub const READ_SCRIPT: &str = "(function () { return window.__wvAlerts || null; })()";

#[derive(Deserialize)]
struct Stored {
    s: Option<String>,
    body: Option<String>,
}

#[derive(Deserialize)]
struct Answer {
    #[serde(rename = "signedIn")]
    signed_in: Option<bool>,
    degraded: Option<bool>,
    items: Option<Vec<serde_json::Value>>,
}

/// Turns what `READ_SCRIPT` returned into a [`Poll`]. Never panics on any input.
pub fn parse_poll(raw: &str) -> Poll {
    let Ok(stored) = serde_json::from_str::<Option<Stored>>(raw) else {
        return Poll::Failed;
    };
    let Some(stored) = stored else {
        // Nothing was ever started in this page (it was reloaded since): ask again.
        return Poll::Failed;
    };
    match stored.s.as_deref() {
        Some("pending") => Poll::Pending,
        Some("wrong-page") => Poll::WrongPage,
        Some("ok") => stored
            .body
            .as_deref()
            .map(parse_answer)
            .unwrap_or(Poll::Failed),
        _ => Poll::Failed,
    }
}

fn parse_answer(body: &str) -> Poll {
    // A bigger answer than the site ever sends is not read at all.
    if body.len() > 64 * 1024 {
        return Poll::Failed;
    }
    let Ok(answer) = serde_json::from_str::<Answer>(body) else {
        return Poll::Failed;
    };
    match answer.signed_in {
        Some(false) => return Poll::SignedOut,
        Some(true) => {}
        None => return Poll::Failed,
    }
    if answer.degraded == Some(true) {
        return Poll::Failed;
    }
    let Some(items) = answer.items else {
        return Poll::Failed;
    };
    Poll::Alerts(
        items
            .iter()
            .take(MAX_ITEMS_READ)
            .filter_map(read_alert)
            .collect(),
    )
}

fn read_alert(value: &serde_json::Value) -> Option<Alert> {
    let id = value.get("id")?.as_str()?;
    if id.is_empty()
        || id.chars().count() > ID_MAX_CHARS
        || !id
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.' | ':'))
    {
        return None;
    }
    let tier = match value.get("tier")?.as_str()? {
        "critical" => Tier::Critical,
        "alert" => Tier::Alert,
        _ => return None,
    };
    let title = clean(value.get("title")?.as_str()?, TITLE_MAX_CHARS);
    if title.is_empty() {
        return None;
    }
    let body = value
        .get("body")
        .and_then(|b| b.as_str())
        .map(|b| clean(b, BODY_MAX_CHARS))
        .filter(|b| !b.is_empty());
    let age_seconds = value
        .get("ageSeconds")
        .and_then(|a| a.as_f64())
        .filter(|a| a.is_finite() && *a >= 0.0)
        .map(|a| a as u64)
        // An age that is missing or nonsense is treated as old: remembered, not shown.
        .unwrap_or(u64::MAX);
    Some(Alert {
        id: id.to_owned(),
        tier,
        title,
        body,
        age_seconds,
    })
}

/// Control characters become spaces, runs of white space become one space, and the text is cut to
/// `max` characters with an ellipsis. A system notification is a place where odd characters
/// (line breaks, bidirectional overrides) have no business.
fn clean(text: &str, max: usize) -> String {
    let mut out = String::new();
    let mut last_was_space = true;
    for c in text.chars() {
        let c = if c.is_control() || is_direction_override(c) {
            ' '
        } else {
            c
        };
        if c.is_whitespace() {
            if !last_was_space {
                out.push(' ');
            }
            last_was_space = true;
        } else {
            out.push(c);
            last_was_space = false;
        }
    }
    let out = out.trim().to_owned();
    if out.chars().count() <= max {
        return out;
    }
    let mut cut: String = out.chars().take(max.saturating_sub(1)).collect();
    while cut.ends_with(char::is_whitespace) {
        cut.pop();
    }
    cut.push('…');
    cut
}

fn is_direction_override(c: char) -> bool {
    matches!(c, '\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}' | '\u{200e}' | '\u{200f}' | '\u{061c}')
}

/// What to do with one answer: what to show now, and which ids to remember.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Plan {
    /// At most [`MAX_SHOWN_AT_ONCE`], critical first.
    pub show: Vec<Alert>,
    /// New and recent, but over the limit: counted in the text, not listed.
    pub more: usize,
    /// Every id that was new in this answer. All of them are remembered, shown or not.
    pub remember: Vec<String>,
}

impl Plan {
    pub fn is_quiet(&self) -> bool {
        self.show.is_empty()
    }
}

/// Decides what is new. A notification is new when its id has not been remembered. New and recent
/// ones are shown (critical first, three at most); new but already old ones are only remembered.
pub fn plan(items: &[Alert], remembered: &HashSet<String>) -> Plan {
    let mut fresh: Vec<&Alert> = Vec::new();
    let mut remember = Vec::new();
    let mut seen_here = HashSet::new();
    for alert in items {
        if remembered.contains(&alert.id) || !seen_here.insert(alert.id.clone()) {
            continue;
        }
        remember.push(alert.id.clone());
        if alert.age_seconds <= SHOW_IF_NEWER_THAN_SECONDS {
            fresh.push(alert);
        }
    }
    // Critical first; the order the site sent (newest first) is kept within a tier.
    fresh.sort_by_key(|a| match a.tier {
        Tier::Critical => 0,
        Tier::Alert => 1,
    });
    let more = fresh.len().saturating_sub(MAX_SHOWN_AT_ONCE);
    let show = fresh.into_iter().take(MAX_SHOWN_AT_ONCE).cloned().collect();
    Plan {
        show,
        more,
        remember,
    }
}

/// The title and text of the system notification for a plan (`None` when there is nothing to show).
/// The words are the notification's own: the app only adds a label for how serious it is.
pub fn toast_text(plan: &Plan) -> Option<(String, String)> {
    let first = plan.show.first()?;
    let label = |tier: Tier| match tier {
        Tier::Critical => "Critical alert",
        Tier::Alert => "Alert",
    };
    if plan.show.len() == 1 && plan.more == 0 {
        let title = clean(&format!("{}: {}", label(first.tier), first.title), 120);
        let body = first
            .body
            .clone()
            .unwrap_or_else(|| "Open World Vitality for details.".to_owned());
        return Some((title, body));
    }
    let total = plan.show.len() + plan.more;
    let critical = plan
        .show
        .iter()
        .filter(|a| a.tier == Tier::Critical)
        .count();
    let title = if critical > 0 {
        format!("{total} new alerts ({critical} critical)")
    } else {
        format!("{total} new alerts")
    };
    let mut lines: Vec<String> = plan.show.iter().map(|a| a.title.clone()).collect();
    if plan.more > 0 {
        lines.push(format!("and {} more", plan.more));
    }
    Some((title, clean(&lines.join("; "), BODY_MAX_CHARS)))
}

/// Adds new ids to the remembered ones, keeping only the newest [`MAX_REMEMBERED`].
pub fn remember(remembered: &mut Vec<String>, new_ids: &[String]) {
    for id in new_ids {
        if !remembered.contains(id) {
            remembered.push(id.clone());
        }
    }
    if remembered.len() > MAX_REMEMBERED {
        let excess = remembered.len() - MAX_REMEMBERED;
        remembered.drain(..excess);
    }
}

/// What the app keeps on disk about background running (one small file in its data folder).
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct State {
    /// `Some(true)`: the person said keep running; `Some(false)`: turned off; `None`: not decided.
    #[serde(default)]
    pub background: Option<bool>,
    /// When the person last said "just quit" (seconds since 1970), so the question is not asked at
    /// every close.
    #[serde(default)]
    pub declined_at: Option<u64>,
    /// Ids of notifications already shown or skipped, oldest first.
    #[serde(default)]
    pub seen: Vec<String>,
}

impl State {
    /// Reads the file's text. Anything unreadable gives the default (undecided, nothing seen).
    pub fn parse(raw: &str) -> State {
        let mut state: State = serde_json::from_str(raw).unwrap_or_default();
        state.seen.retain(|id| {
            !id.is_empty()
                && id.chars().count() <= ID_MAX_CHARS
                && id
                    .chars()
                    .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.' | ':'))
        });
        if state.seen.len() > MAX_REMEMBERED {
            let excess = state.seen.len() - MAX_REMEMBERED;
            state.seen.drain(..excess);
        }
        state
    }

    pub fn to_json(&self) -> String {
        serde_json::to_string(self).unwrap_or_else(|_| "{}".to_owned())
    }

    pub fn running_in_background(&self) -> bool {
        self.background == Some(true)
    }
}

/// Whether a close of the window should ask "keep running in the background?". Only when the
/// person is signed in (otherwise there are no alerts to wait for), has not decided, and has not
/// said no recently.
pub fn should_ask(state: &State, signed_in: bool, now_seconds: u64) -> bool {
    if !signed_in || state.background.is_some() {
        return false;
    }
    match state.declined_at {
        Some(then) => now_seconds.saturating_sub(then) >= ASK_AGAIN_AFTER_SECONDS,
        None => true,
    }
}

/// Whether the window should stay hidden when the app starts: only when it was started at sign-in
/// (the flag) and the person has background running on.
pub fn start_hidden(args: &[String], state: &State) -> bool {
    state.running_in_background() && args.iter().any(|a| a == BACKGROUND_FLAG)
}

/// Whether a list of cookie names means a person is signed in (either sign-in cookie present).
pub fn is_signed_in<'a>(cookie_names: impl IntoIterator<Item = &'a str>) -> bool {
    cookie_names
        .into_iter()
        .any(|name| SESSION_COOKIES.contains(&name))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn alert(id: &str, tier: Tier, age: u64) -> Alert {
        Alert {
            id: id.to_owned(),
            tier,
            title: format!("Title {id}"),
            body: Some(format!("Body {id}")),
            age_seconds: age,
        }
    }

    fn stored(s: &str, body: Option<&str>) -> String {
        match body {
            Some(b) => serde_json::json!({ "s": s, "id": 1, "body": b }).to_string(),
            None => serde_json::json!({ "s": s, "id": 1 }).to_string(),
        }
    }

    fn answer(items: serde_json::Value) -> String {
        stored(
            "ok",
            Some(&serde_json::json!({ "signedIn": true, "items": items }).to_string()),
        )
    }

    #[test]
    fn the_script_names_the_site_and_the_path_as_safe_literals() {
        let site = Url::parse("https://world-vitality.vercel.app").unwrap();
        let script = start_script(&site);
        assert!(script.contains(r#"location.origin !== "https://world-vitality.vercel.app""#));
        assert!(script.contains(r#"fetch("/api/notifications/recent""#));
        // The only address in it is the site's own: no other http(s) address, so nothing can be sent elsewhere.
        assert_eq!(script.matches("http").count(), 1);
        assert!(script.contains("credentials: 'same-origin'"));
    }

    #[test]
    fn a_test_copy_of_the_site_gets_its_own_origin_in_the_script() {
        let site = Url::parse("http://127.0.0.1:3107/some/page?x=1").unwrap();
        let script = start_script(&site);
        assert!(script.contains(r#""http://127.0.0.1:3107""#));
        assert!(!script.contains("some/page"));
    }

    #[test]
    fn what_the_page_says_is_read_into_a_state() {
        assert_eq!(parse_poll("null"), Poll::Failed);
        assert_eq!(parse_poll(""), Poll::Failed);
        assert_eq!(parse_poll("not json"), Poll::Failed);
        assert_eq!(parse_poll(&stored("pending", None)), Poll::Pending);
        assert_eq!(parse_poll(&stored("wrong-page", None)), Poll::WrongPage);
        assert_eq!(parse_poll(&stored("failed", None)), Poll::Failed);
        assert_eq!(parse_poll(&stored("anything-else", None)), Poll::Failed);
        assert_eq!(parse_poll(&stored("ok", None)), Poll::Failed);
        assert_eq!(parse_poll(&stored("ok", Some("garbage"))), Poll::Failed);
    }

    #[test]
    fn signed_out_and_degraded_answers_are_told_apart() {
        let out = stored("ok", Some(r#"{"signedIn":false}"#));
        assert_eq!(parse_poll(&out), Poll::SignedOut);
        let degraded = stored("ok", Some(r#"{"signedIn":true,"degraded":true}"#));
        assert_eq!(parse_poll(&degraded), Poll::Failed);
        // No `signedIn` at all is not trusted as "signed in".
        let unknown = stored("ok", Some(r#"{"items":[]}"#));
        assert_eq!(parse_poll(&unknown), Poll::Failed);
        // Signed in with no `items` list is a broken answer, not "no alerts".
        let no_items = stored("ok", Some(r#"{"signedIn":true}"#));
        assert_eq!(parse_poll(&no_items), Poll::Failed);
    }

    #[test]
    fn a_normal_answer_is_read_item_by_item() {
        let raw = answer(serde_json::json!([
            { "id": "5f1c-aa", "tier": "critical", "title": "Tornado Warning", "body": "Take cover now.", "ageSeconds": 120 },
            { "id": "heat:1", "tier": "alert", "title": "Satellite heat near Home", "body": null, "ageSeconds": 4000.7 }
        ]));
        let Poll::Alerts(items) = parse_poll(&raw) else {
            panic!("expected alerts");
        };
        assert_eq!(items.len(), 2);
        assert_eq!(items[0].tier, Tier::Critical);
        assert_eq!(items[0].body.as_deref(), Some("Take cover now."));
        assert_eq!(items[1].body, None);
        assert_eq!(items[1].age_seconds, 4000);
        assert_eq!(
            parse_poll(&answer(serde_json::json!([]))),
            Poll::Alerts(vec![])
        );
    }

    #[test]
    fn bad_items_are_dropped_and_odd_text_is_made_plain() {
        let long = "x".repeat(500);
        let raw = answer(serde_json::json!([
            { "id": "", "tier": "alert", "title": "no id", "ageSeconds": 1 },
            { "id": "has space", "tier": "alert", "title": "bad id", "ageSeconds": 1 },
            { "id": "javascript:alert(1)//", "tier": "alert", "title": "x/ is not an id character", "ageSeconds": 1 },
            { "id": "a", "tier": "info", "title": "wrong tier", "ageSeconds": 1 },
            { "id": "b", "tier": "alert", "title": "   ", "ageSeconds": 1 },
            { "id": "c", "tier": "alert", "title": 5, "ageSeconds": 1 },
            { "id": "d", "tier": "alert", "title": "Line\nbreak\u{202e}override", "body": long, "ageSeconds": -5 },
            { "id": "e", "tier": "alert", "title": "No age" }
        ]));
        let Poll::Alerts(items) = parse_poll(&raw) else {
            panic!("expected alerts");
        };
        let ids: Vec<&str> = items.iter().map(|a| a.id.as_str()).collect();
        assert_eq!(ids, ["d", "e"]);
        assert_eq!(items[0].title, "Line break override");
        assert!(items[0].body.as_ref().unwrap().chars().count() <= BODY_MAX_CHARS);
        assert!(items[0].body.as_ref().unwrap().ends_with('…'));
        // A negative or missing age counts as old: remembered, never shown.
        assert_eq!(items[0].age_seconds, u64::MAX);
        assert_eq!(items[1].age_seconds, u64::MAX);
    }

    #[test]
    fn a_huge_answer_is_not_read() {
        let huge = "a".repeat(70 * 1024);
        assert_eq!(parse_poll(&stored("ok", Some(&huge))), Poll::Failed);
    }

    #[test]
    fn only_ten_items_are_read() {
        let items: Vec<_> = (0..30)
            .map(|i| serde_json::json!({ "id": format!("n{i}"), "tier": "alert", "title": "t", "ageSeconds": 1 }))
            .collect();
        let Poll::Alerts(read) = parse_poll(&answer(serde_json::Value::Array(items))) else {
            panic!("expected alerts");
        };
        assert_eq!(read.len(), MAX_ITEMS_READ);
    }

    #[test]
    fn new_recent_alerts_are_shown_critical_first_three_at_most() {
        let items = vec![
            alert("a1", Tier::Alert, 10),
            alert("c1", Tier::Critical, 10),
            alert("a2", Tier::Alert, 10),
            alert("a3", Tier::Alert, 10),
            alert("a4", Tier::Alert, 10),
        ];
        let plan = plan(&items, &HashSet::new());
        let ids: Vec<&str> = plan.show.iter().map(|a| a.id.as_str()).collect();
        assert_eq!(ids, ["c1", "a1", "a2"]);
        assert_eq!(plan.more, 2);
        // Every new id is remembered, including the two only counted.
        assert_eq!(plan.remember.len(), 5);
    }

    #[test]
    fn what_was_already_shown_is_not_shown_again() {
        let items = vec![alert("a1", Tier::Alert, 10), alert("a2", Tier::Alert, 10)];
        let remembered: HashSet<String> = ["a1".to_owned()].into();
        let plan = plan(&items, &remembered);
        assert_eq!(plan.show.len(), 1);
        assert_eq!(plan.show[0].id, "a2");
        assert_eq!(plan.remember, ["a2"]);
        let again = super::plan(&items, &["a1".to_owned(), "a2".to_owned()].into());
        assert!(again.is_quiet());
        assert!(again.remember.is_empty());
    }

    #[test]
    fn an_alert_that_was_already_old_is_remembered_but_not_shown() {
        let old = SHOW_IF_NEWER_THAN_SECONDS + 1;
        let items = vec![
            alert("old", Tier::Critical, old),
            alert("edge", Tier::Alert, SHOW_IF_NEWER_THAN_SECONDS),
            alert("unknown", Tier::Critical, u64::MAX),
        ];
        let plan = plan(&items, &HashSet::new());
        let ids: Vec<&str> = plan.show.iter().map(|a| a.id.as_str()).collect();
        assert_eq!(ids, ["edge"]);
        assert_eq!(plan.remember, ["old", "edge", "unknown"]);
    }

    #[test]
    fn a_repeated_id_in_one_answer_counts_once() {
        let items = vec![alert("x", Tier::Alert, 1), alert("x", Tier::Alert, 1)];
        let plan = plan(&items, &HashSet::new());
        assert_eq!(plan.show.len(), 1);
        assert_eq!(plan.remember, ["x"]);
    }

    #[test]
    fn one_alert_reads_as_its_own_words_with_a_label() {
        let plan = plan(&[alert("c1", Tier::Critical, 1)], &HashSet::new());
        let (title, body) = toast_text(&plan).unwrap();
        assert_eq!(title, "Critical alert: Title c1");
        assert_eq!(body, "Body c1");

        let mut no_body = alert("a1", Tier::Alert, 1);
        no_body.body = None;
        let plan = super::plan(&[no_body], &HashSet::new());
        let (title, body) = toast_text(&plan).unwrap();
        assert_eq!(title, "Alert: Title a1");
        assert_eq!(body, "Open World Vitality for details.");
    }

    #[test]
    fn several_alerts_are_summarised() {
        let items: Vec<_> = (1..=5)
            .map(|i| alert(&format!("a{i}"), Tier::Alert, 1))
            .collect();
        let (title, body) = toast_text(&plan(&items, &HashSet::new())).unwrap();
        assert_eq!(title, "5 new alerts");
        assert_eq!(body, "Title a1; Title a2; Title a3; and 2 more");

        let mixed = vec![alert("a", Tier::Alert, 1), alert("c", Tier::Critical, 1)];
        let (title, body) = toast_text(&plan(&mixed, &HashSet::new())).unwrap();
        assert_eq!(title, "2 new alerts (1 critical)");
        assert_eq!(body, "Title c; Title a");
    }

    #[test]
    fn nothing_new_means_no_notification() {
        assert_eq!(toast_text(&plan(&[], &HashSet::new())), None);
    }

    #[test]
    fn remembered_ids_keep_only_the_newest() {
        let mut remembered: Vec<String> = (0..MAX_REMEMBERED).map(|i| format!("old{i}")).collect();
        remember(&mut remembered, &["new1".to_owned(), "old5".to_owned()]);
        assert_eq!(remembered.len(), MAX_REMEMBERED);
        assert_eq!(remembered.last().unwrap(), "new1");
        assert!(!remembered.contains(&"old0".to_owned()));
        assert_eq!(remembered.iter().filter(|id| *id == "old5").count(), 1);
    }

    #[test]
    fn the_saved_state_round_trips_and_survives_junk() {
        let state = State {
            background: Some(true),
            declined_at: Some(1_700_000_000),
            seen: vec!["a".to_owned(), "b".to_owned()],
        };
        assert_eq!(State::parse(&state.to_json()), state);
        assert_eq!(State::parse(""), State::default());
        assert_eq!(State::parse("[1,2]"), State::default());
        assert_eq!(State::parse(r#"{"background":"yes"}"#), State::default());
        // Missing fields are fine; an odd id in the list is dropped.
        let partial = State::parse(r#"{"background":false,"seen":["ok","bad id",""]}"#);
        assert_eq!(partial.background, Some(false));
        assert_eq!(partial.seen, ["ok"]);
        assert!(!partial.running_in_background());
    }

    #[test]
    fn a_long_saved_list_is_trimmed_when_read() {
        let ids: Vec<String> = (0..MAX_REMEMBERED + 50).map(|i| format!("n{i}")).collect();
        let raw = serde_json::json!({ "background": true, "seen": ids }).to_string();
        let state = State::parse(&raw);
        assert_eq!(state.seen.len(), MAX_REMEMBERED);
        assert_eq!(state.seen[0], "n50");
    }

    #[test]
    fn the_question_is_asked_only_when_it_can_matter() {
        let undecided = State::default();
        assert!(should_ask(&undecided, true, 100));
        // Not signed in: there are no alerts to wait for, so nothing to ask.
        assert!(!should_ask(&undecided, false, 100));
        // Already decided either way.
        for decided in [Some(true), Some(false)] {
            let state = State {
                background: decided,
                ..State::default()
            };
            assert!(!should_ask(&state, true, 100));
        }
        // A recent "just quit" is respected, an old one is not.
        let declined = State {
            declined_at: Some(1_000),
            ..State::default()
        };
        assert!(!should_ask(
            &declined,
            true,
            1_000 + ASK_AGAIN_AFTER_SECONDS - 1
        ));
        assert!(should_ask(&declined, true, 1_000 + ASK_AGAIN_AFTER_SECONDS));
        // A clock that went backwards does not ask early.
        assert!(!should_ask(&declined, true, 10));
    }

    #[test]
    fn the_window_starts_hidden_only_at_sign_in_with_background_on() {
        let on = State {
            background: Some(true),
            ..State::default()
        };
        let flagged = vec!["world-vitality.exe".to_owned(), BACKGROUND_FLAG.to_owned()];
        let plain = vec!["world-vitality.exe".to_owned()];
        assert!(start_hidden(&flagged, &on));
        assert!(!start_hidden(&plain, &on));
        // The flag alone, with background switched off or undecided, opens the window normally.
        assert!(!start_hidden(&flagged, &State::default()));
        let off = State {
            background: Some(false),
            ..State::default()
        };
        assert!(!start_hidden(&flagged, &off));
    }

    #[test]
    fn signed_in_means_one_of_the_two_site_cookies_is_present() {
        assert!(is_signed_in(["theme", "wv_session"]));
        assert!(is_signed_in(["wv_refresh"]));
        assert!(!is_signed_in(["theme", "wv_session_x"]));
        assert!(!is_signed_in([]));
    }

    #[test]
    fn the_cookie_names_match_the_websites() {
        let path = concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../../../apps/web/lib/constants.ts"
        );
        let web = std::fs::read_to_string(path).expect("constants.ts is in this repository");
        for name in SESSION_COOKIES {
            assert!(
                web.contains(&format!("\"{name}\"")),
                "apps/web/lib/constants.ts no longer has the cookie {name}"
            );
        }
    }

    #[test]
    fn the_page_the_app_asks_exists_and_gets_the_session_refresh() {
        let root = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../..");
        let route = format!("{root}/apps/web/app{ALERTS_PATH}/route.ts");
        assert!(
            std::path::Path::new(&route).exists(),
            "the site has no {ALERTS_PATH} route"
        );
        // The site's middleware (which refreshes an expired session) must cover that path.
        let middleware = std::fs::read_to_string(format!("{root}/apps/web/middleware.ts"))
            .expect("middleware.ts is in this repository");
        assert!(
            middleware.contains("\"/api/notifications/:path*\""),
            "the middleware no longer covers /api/notifications, so a background ask could not refresh a session"
        );
    }
}
