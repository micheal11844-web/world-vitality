import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DESKTOP_ALERT_MAX_ITEMS,
  desktopAlerts,
  fieldCommentNotification,
  groupByTier,
  heatNearPlaceNotification,
  isNotificationMessageKey,
  isNwsCoverageCountry,
  isStillActive,
  isSyncDue,
  membershipAddedNotification,
  officialAlertTier,
  officialAlertToNotification,
  paymentFailedNotification,
  refundProcessedNotification,
  ownershipReceivedNotification,
  safeInternalHref,
  summarize,
  timeAgo,
  truncateText,
  visibleNotifications,
  type Notification,
  type OfficialAlertInput,
} from "../notifications.js";

const NOW = new Date("2026-10-13T12:00:00Z");

function n(overrides: Partial<Notification> = {}): Notification {
  return {
    id: "n1",
    source: "official_alert",
    tier: "info",
    title: "t",
    body: null,
    detail: null,
    href: null,
    createdAt: "2026-10-13T10:00:00Z",
    expiresAt: null,
    readAt: null,
    dismissedAt: null,
    messageKey: null,
    messageParams: null,
    ...overrides,
  };
}

function alert(overrides: Partial<OfficialAlertInput> = {}): OfficialAlertInput {
  return {
    id: "urn:oid:1",
    event: "Flash Flood Warning",
    headline: "Flash Flood Warning issued for Travis County",
    severity: "Severe",
    urgency: "Immediate",
    certainty: "Observed",
    description: "Heavy rain is causing flooding.",
    instruction: "Move to higher ground now.",
    areaDesc: "Travis County",
    effective: "2026-10-13T11:30:00Z",
    expires: "2026-10-13T15:00:00Z",
    senderName: "NWS Austin/San Antonio TX",
    ...overrides,
  };
}

// ---- officialAlertTier --------------------------------------------------

test("Extreme severity is critical regardless of urgency (unless past)", () => {
  assert.equal(
    officialAlertTier({ severity: "Extreme", urgency: "Immediate", certainty: "Observed" }),
    "critical",
  );
  assert.equal(
    officialAlertTier({ severity: "Extreme", urgency: "Expected", certainty: "Likely" }),
    "critical",
  );
});

test("Severe + Immediate is critical; Severe otherwise is an alert", () => {
  assert.equal(officialAlertTier({ severity: "Severe", urgency: "Immediate" }), "critical");
  assert.equal(officialAlertTier({ severity: "Severe", urgency: "Expected" }), "alert");
  assert.equal(officialAlertTier({ severity: "Severe", urgency: "Future" }), "alert");
});

test("Moderate is an alert; Minor and Unknown are informational", () => {
  assert.equal(officialAlertTier({ severity: "Moderate", urgency: "Expected" }), "alert");
  assert.equal(officialAlertTier({ severity: "Minor", urgency: "Expected" }), "info");
  assert.equal(officialAlertTier({ severity: "Unknown", urgency: "Unknown" }), "info");
});

test("a Past event is not shown at all", () => {
  assert.equal(officialAlertTier({ severity: "Extreme", urgency: "Past" }), null);
});

test("an Unlikely certainty is capped below critical", () => {
  assert.equal(
    officialAlertTier({ severity: "Extreme", urgency: "Immediate", certainty: "Unlikely" }),
    "alert",
  );
});

test("matching is case-insensitive and whitespace-tolerant", () => {
  assert.equal(officialAlertTier({ severity: " severe ", urgency: "IMMEDIATE" }), "critical");
});

// ---- isStillActive ------------------------------------------------------

test("isStillActive", () => {
  assert.equal(isStillActive("2026-10-13T13:00:00Z", NOW), true);
  assert.equal(isStillActive("2026-10-13T11:00:00Z", NOW), false);
  assert.equal(isStillActive(null, NOW), true);
  assert.equal(isStillActive("not a date", NOW), true);
});

// ---- safeInternalHref ---------------------------------------------------

test("safeInternalHref only allows in-app paths", () => {
  assert.equal(safeInternalHref("/workspaces/agriculture"), "/workspaces/agriculture");
  assert.equal(safeInternalHref("/settings#notifications"), "/settings#notifications");
  assert.equal(safeInternalHref("//evil.example"), null);
  assert.equal(safeInternalHref("https://evil.example"), null);
  assert.equal(safeInternalHref("javascript:alert(1)"), null);
  assert.equal(safeInternalHref("/a\\b"), null);
  assert.equal(safeInternalHref("/a\nb"), null);
  assert.equal(safeInternalHref("/" + "x".repeat(250)), null);
  assert.equal(safeInternalHref(null), null);
  assert.equal(safeInternalHref(""), null);
});

// ---- truncateText -------------------------------------------------------

test("truncateText leaves short text alone and cuts long text on a word", () => {
  assert.equal(truncateText("  short   text ", 50), "short text");
  const out = truncateText("The quick brown fox jumps over the lazy dog", 20);
  assert.ok(out.endsWith("…"));
  assert.ok(out.length <= 20);
  assert.ok(!out.includes("  "));
});

// ---- visibleNotifications ----------------------------------------------

test("dismissed and expired notifications are hidden", () => {
  const items = [
    n({ id: "ok" }),
    n({ id: "dismissed", dismissedAt: "2026-10-13T11:00:00Z" }),
    n({ id: "expired", expiresAt: "2026-10-13T11:00:00Z" }),
  ];
  const visible = visibleNotifications(items, DEFAULT_NOTIFICATION_SETTINGS, NOW);
  assert.deepEqual(
    visible.map((x) => x.id),
    ["ok"],
  );
});

test("'alerts and up' hides informational official alerts but never critical or alert", () => {
  const items = [
    n({ id: "c", tier: "critical" }),
    n({ id: "a", tier: "alert" }),
    n({ id: "i", tier: "info" }),
  ];
  const visible = visibleNotifications(
    items,
    { officialMinTier: "alert", collaborationEnabled: true },
    NOW,
  );
  assert.deepEqual(visible.map((x) => x.id).sort(), ["a", "c"]);
});

test("turning collaboration off hides only collaboration items", () => {
  const items = [
    n({ id: "official", source: "official_alert", tier: "info" }),
    n({ id: "collab", source: "collaboration", tier: "info" }),
  ];
  const visible = visibleNotifications(
    items,
    { officialMinTier: "info", collaborationEnabled: false },
    NOW,
  );
  assert.deepEqual(
    visible.map((x) => x.id),
    ["official"],
  );
});

test("a critical alert can never be hidden by settings", () => {
  const items = [n({ id: "c", tier: "critical" })];
  for (const officialMinTier of ["info", "alert"] as const) {
    for (const collaborationEnabled of [true, false]) {
      assert.equal(
        visibleNotifications(items, { officialMinTier, collaborationEnabled }, NOW).length,
        1,
      );
    }
  }
});

// ---- groupByTier / summarize -------------------------------------------

test("groupByTier keeps tiers separate and orders unread-first, then newest", () => {
  const items = [
    n({ id: "info-new", tier: "info", createdAt: "2026-10-13T11:59:00Z" }),
    n({ id: "crit-old", tier: "critical", createdAt: "2026-10-12T01:00:00Z" }),
    n({ id: "alert-read-new", tier: "alert", createdAt: "2026-10-13T11:00:00Z", readAt: "x" }),
    n({ id: "alert-unread-old", tier: "alert", createdAt: "2026-10-13T08:00:00Z" }),
  ];
  const g = groupByTier(items);
  assert.deepEqual(
    g.critical.map((x) => x.id),
    ["crit-old"],
  );
  assert.deepEqual(
    g.alert.map((x) => x.id),
    ["alert-unread-old", "alert-read-new"],
  );
  assert.deepEqual(
    g.info.map((x) => x.id),
    ["info-new"],
  );
});

test("an old critical item still sits in the critical group above newer routine ones", () => {
  const g = groupByTier([
    n({ id: "routine", tier: "info", createdAt: "2026-10-13T11:59:00Z" }),
    n({ id: "crit", tier: "critical", createdAt: "2026-10-01T00:00:00Z" }),
  ]);
  assert.equal(g.critical[0]?.id, "crit");
});

test("summarize counts unread and critical-unread from the visible set", () => {
  const s = summarize([
    n({ tier: "critical" }),
    n({ tier: "critical", readAt: "x" }),
    n({ tier: "alert" }),
    n({ tier: "info", readAt: "x" }),
  ]);
  assert.deepEqual(s, { unread: 2, criticalUnread: 1 });
  assert.deepEqual(summarize([]), { unread: 0, criticalUnread: 0 });
});

// ---- timeAgo / isSyncDue -----------------------------------------------

test("timeAgo", () => {
  const ago = (ms: number) => new Date(NOW.getTime() - ms).toISOString();
  assert.equal(timeAgo(ago(10_000), NOW), "just now");
  assert.equal(timeAgo(ago(60_000), NOW), "1 minute ago");
  assert.equal(timeAgo(ago(5 * 60_000), NOW), "5 minutes ago");
  assert.equal(timeAgo(ago(3 * 3600_000), NOW), "3 hours ago");
  assert.equal(timeAgo(ago(2 * 86400_000), NOW), "2 days ago");
  assert.equal(timeAgo("garbage", NOW), "");
});

test("isSyncDue respects the interval and treats missing/garbage as due", () => {
  const ago = (ms: number) => new Date(NOW.getTime() - ms).toISOString();
  assert.equal(isSyncDue(null, NOW), true);
  assert.equal(isSyncDue("garbage", NOW), true);
  assert.equal(isSyncDue(ago(5 * 60_000), NOW), false);
  assert.equal(isSyncDue(ago(11 * 60_000), NOW), true);
  assert.equal(isSyncDue(ago(30_000), NOW, 60_000), false);
  assert.equal(isSyncDue(ago(61_000), NOW, 60_000), true);
});

// ---- officialAlertToNotification ---------------------------------------

test("an active severe/immediate alert becomes a critical notification relaying official text", () => {
  const out = officialAlertToNotification(alert(), NOW);
  assert.ok(out);
  assert.equal(out.tier, "critical");
  assert.equal(out.source, "official_alert");
  assert.equal(out.title, "Flash Flood Warning");
  assert.equal(out.body, "Move to higher ground now.");
  assert.equal(out.dedupeKey, "nws:urn:oid:1");
  assert.equal(out.expiresAt, "2026-10-13T15:00:00Z");
  assert.equal(out.createdAt, "2026-10-13T11:30:00Z");
  assert.ok(out.detail?.includes("Heavy rain is causing flooding."));
  assert.ok(out.detail?.includes("What to do: Move to higher ground now."));
  assert.ok(out.detail?.includes("Issued by: NWS Austin/San Antonio TX"));
  assert.equal(out.href, null);
});

test("falls back to the headline when there is no instruction", () => {
  const out = officialAlertToNotification(alert({ instruction: null }), NOW);
  assert.equal(out?.body, "Flash Flood Warning issued for Travis County");
});

test("expired or past alerts produce nothing", () => {
  assert.equal(officialAlertToNotification(alert({ expires: "2026-10-13T11:00:00Z" }), NOW), null);
  assert.equal(officialAlertToNotification(alert({ urgency: "Past" }), NOW), null);
});

test("a future effective time is not used as the created time", () => {
  const out = officialAlertToNotification(alert({ effective: "2026-10-14T00:00:00Z" }), NOW);
  assert.equal(out?.createdAt, NOW.toISOString());
});

test("an unparseable expiry is stored as no expiry, not a bad string", () => {
  const out = officialAlertToNotification(alert({ expires: "soon" }), NOW);
  assert.equal(out?.expiresAt, null);
});

test("very long official text is only ever shortened", () => {
  const long = "word ".repeat(2000);
  const out = officialAlertToNotification(alert({ description: long, instruction: long }), NOW);
  assert.ok(out);
  assert.ok((out.body ?? "").length <= 240);
  assert.ok((out.detail ?? "").length <= 3900);
});

// ---- collaboration builders --------------------------------------------

test("field comment notification uses display name, else the email's local part only", () => {
  const withName = fieldCommentNotification({
    commentId: "c1",
    fieldName: "North Field",
    commenterDisplayName: "Ada",
    commenterEmail: "ada@example.com",
    commentBody: "Looks dry.",
  });
  assert.equal(withName.title, "Ada commented on North Field");
  assert.equal(withName.messageKey, "field_comment");
  assert.deepEqual(withName.messageParams, { who: "Ada", field: "North Field" });
  assert.equal(withName.dedupeKey, "comment:c1");
  assert.equal(withName.tier, "info");
  assert.equal(withName.source, "collaboration");

  const noName = fieldCommentNotification({
    commentId: "c2",
    fieldName: "North Field",
    commenterDisplayName: null,
    commenterEmail: "ada.lovelace@example.com",
    commentBody: "x",
  });
  assert.equal(noName.title, "ada.lovelace commented on North Field");
  assert.ok(!noName.title.includes("@"));

  const anonymous = fieldCommentNotification({
    commentId: "c3",
    fieldName: "North Field",
    commenterDisplayName: null,
    commenterEmail: null,
    commentBody: "x",
  });
  assert.equal(anonymous.title, "Someone commented on North Field");
  assert.equal(anonymous.messageParams?.who, "");
});

test("membership notification links to the workspace and is idempotent per day", () => {
  const a = membershipAddedNotification({
    workspaceId: "agriculture",
    workspaceLabel: "Agriculture",
    roleId: "operational_user",
    roleLabel: "Operational user",
    now: NOW,
  });
  assert.equal(a.href, "/workspaces/agriculture");
  // Stored as data too, so the inbox can re-render it in the reader's language.
  assert.equal(a.messageKey, "member_added");
  assert.deepEqual(a.messageParams, {
    workspaceId: "agriculture",
    workspaceLabel: "Agriculture",
    roleId: "operational_user",
    roleLabel: "Operational user",
  });
  assert.equal(a.title, "You now have access to Agriculture");
  assert.equal(a.dedupeKey, "member:agriculture:2026-10-13");
});

test("isNwsCoverageCountry: U.S. and territories yes, elsewhere no, unknown null", () => {
  assert.equal(isNwsCoverageCountry("United States"), true);
  assert.equal(isNwsCoverageCountry("  puerto rico "), true);
  assert.equal(isNwsCoverageCountry("Guam"), true);
  assert.equal(isNwsCoverageCountry("Nigeria"), false);
  assert.equal(isNwsCoverageCountry("Canada"), false);
  assert.equal(isNwsCoverageCountry(null), null);
  assert.equal(isNwsCoverageCountry(""), null);
});

test("a failed-payment notice is an alert that links to the plan screen, once per subscription per day", () => {
  const input = { subscriptionCode: "SUB_1", plan: "standard", planLabel: "Standard", now: NOW };
  const a = paymentFailedNotification(input);
  assert.equal(a.source, "billing");
  assert.equal(a.tier, "alert");
  assert.equal(a.href, "/billing");
  assert.equal(a.messageKey, "payment_failed");
  assert.deepEqual(a.messageParams, { plan: "standard", planLabel: "Standard" });
  assert.equal(a.body, "We couldn't renew your Standard plan. Update your card to keep it.");
  assert.equal(a.dedupeKey, "payment_failed:SUB_1:2026-10-13");
  // Paystack retries a failed charge: the same day gives the same key (so the
  // store keeps one row), the next day a new one.
  assert.equal(
    paymentFailedNotification({ ...input, now: new Date("2026-10-13T23:59:00Z") }).dedupeKey,
    a.dedupeKey,
  );
  assert.notEqual(
    paymentFailedNotification({ ...input, now: new Date("2026-10-14T00:01:00Z") }).dedupeKey,
    a.dedupeKey,
  );
  assert.equal(isNotificationMessageKey("payment_failed"), true);
});

test("a refund notice is informational, links to the plan screen, once per payment, and says the plan is unchanged", () => {
  const a = refundProcessedNotification({
    reference: "ref_1",
    plan: "standard",
    planLabel: "Standard",
  });
  assert.equal(a.source, "billing");
  assert.equal(a.tier, "info");
  assert.equal(a.href, "/billing");
  assert.equal(a.messageKey, "payment_refunded");
  assert.deepEqual(a.messageParams, { plan: "standard", planLabel: "Standard" });
  assert.ok(a.body?.includes("Standard plan payment"));
  assert.ok(a.body?.includes("doesn’t change your plan"));
  // Keyed by the payment, so a repeated event cannot make a second notice.
  assert.equal(a.dedupeKey, "payment_refunded:ref_1");
  assert.equal(
    refundProcessedNotification({ reference: "ref_1", plan: "", planLabel: "" }).dedupeKey,
    a.dedupeKey,
  );
  assert.ok(
    refundProcessedNotification({ reference: "ref_2", plan: "", planLabel: "" }).body?.includes(
      "your payment.",
    ),
  );
  assert.equal(isNotificationMessageKey("payment_refunded"), true);
});

test("an ownership notice names the previous owner by display name or the start of their email, and links to Settings", () => {
  const base = {
    organizationId: "org-1",
    organizationName: "Acme Farms",
    fromDisplayName: "Chidi Customer",
    fromEmail: "customer@example.com",
    now: NOW,
  };
  const a = ownershipReceivedNotification(base);
  assert.equal(a.source, "collaboration");
  assert.equal(a.tier, "info");
  assert.equal(a.href, "/settings");
  assert.equal(a.title, "Chidi Customer made you the owner of Acme Farms");
  assert.equal(a.messageKey, "ownership_received");
  assert.deepEqual(a.messageParams, { who: "Chidi Customer", organisation: "Acme Farms" });
  assert.equal(isNotificationMessageKey("ownership_received"), true);
  // No display name: the part before the "@", never the whole address.
  const b = ownershipReceivedNotification({ ...base, fromDisplayName: " " });
  assert.equal(b.messageParams?.who, "customer");
  assert.ok(!JSON.stringify(b).includes("example.com"));
  // Nobody known: stored English says "Someone", the stored param is empty so
  // the reader's own language supplies the word.
  const c = ownershipReceivedNotification({ ...base, fromDisplayName: null, fromEmail: null });
  assert.equal(c.title, "Someone made you the owner of Acme Farms");
  assert.equal(c.messageParams?.who, "");
});

test("each hand-over gets its own notice, even if it is handed back the same day", () => {
  const input = {
    organizationId: "org-1",
    organizationName: "Acme",
    fromDisplayName: null,
    fromEmail: "a@b.test",
  };
  const first = ownershipReceivedNotification({ ...input, now: new Date("2026-10-13T10:00:00Z") });
  const back = ownershipReceivedNotification({ ...input, now: new Date("2026-10-13T16:30:00Z") });
  assert.notEqual(first.dedupeKey, back.dedupeKey);
  assert.ok((first.dedupeKey ?? "").length <= 190);
});

test("a plan notice is shown whatever the notification settings say, until it is dismissed", () => {
  const notice = n({ source: "billing", tier: "alert" });
  const quiet = { officialMinTier: "alert" as const, collaborationEnabled: false };
  assert.equal(visibleNotifications([notice], quiet, NOW).length, 1);
  assert.equal(visibleNotifications([{ ...notice, tier: "info" }], quiet, NOW).length, 1);
  assert.equal(
    visibleNotifications([{ ...notice, dismissedAt: NOW.toISOString() }], quiet, NOW).length,
    0,
  );
  // The settings still narrow what they are meant to narrow.
  assert.equal(visibleNotifications([n({ source: "collaboration" })], quiet, NOW).length, 0);
});

// ---- heat near a saved place ---------------------------------------------

const HEAT_NOW = new Date("2026-11-12T12:00:00Z");

function heat(overrides: Partial<Parameters<typeof heatNearPlaceNotification>[0]> = {}) {
  return heatNearPlaceNotification({
    placeId: "agriculture-abc",
    placeLabel: "North field",
    distanceKm: 4.4,
    detections: 1,
    passAt: "2026-11-12T10:00:00Z",
    latitude: 7.41234,
    longitude: 3.90567,
    now: HEAT_NOW,
    ...overrides,
  });
}

test("heat near a place is an alert from its own source, never critical, and says it is not a confirmed fire", () => {
  const item = heat();
  assert.equal(item.source, "heat_watch");
  assert.equal(item.tier, "alert");
  assert.equal(item.title, "Satellite heat near North field");
  assert.match(item.body ?? "", /about 4 km from North field, 2 hours ago/);
  assert.match(item.body ?? "", /not a confirmed fire/);
  assert.match(item.body ?? "", /farm burning or a gas flare/);
  assert.equal(item.messageKey, "heat_near_place");
  assert.deepEqual(item.messageParams, {
    place: "North field",
    km: "4",
    detections: "1",
    passAt: "2026-11-12T10:00:00Z",
  });
});

test("heat near a place links to the Globe on the detection, with a safe in-app address", () => {
  const item = heat();
  assert.equal(item.href, "/globe?heat=7.412,3.906");
  assert.equal(safeInternalHref(item.href), item.href);
});

test("heat near a place is one per place per day, and ends after a day", () => {
  assert.equal(heat().dedupeKey, "heat:agriculture-abc:2026-11-12");
  assert.equal(heat({ placeId: "home" }).dedupeKey, "heat:home:2026-11-12");
  const nextDay = heat({ now: new Date("2026-11-13T00:30:00Z") });
  assert.equal(nextDay.dedupeKey, "heat:agriculture-abc:2026-11-13");
  assert.equal(heat().expiresAt, "2026-11-13T12:00:00.000Z");
});

test("heat near a place says how many detections when there are several, and never less than 1 km", () => {
  assert.match(heat({ detections: 3 }).body ?? "", /\(3 detections\)/);
  assert.doesNotMatch(heat({ detections: 1 }).body ?? "", /detections\)/);
  assert.match(heat({ distanceKm: 0.2 }).body ?? "", /about 1 km/);
  assert.equal(heat({ distanceKm: 0.2 }).messageParams?.km, "1");
});

test("a very long place name is shortened, and the stored fields stay within the table's limits", () => {
  const item = heat({ placeLabel: "A".repeat(500) });
  assert.ok((item.title ?? "").length <= 160);
  assert.ok((item.body ?? "").length <= 400);
  assert.ok((item.dedupeKey ?? "").length <= 200);
  assert.ok(((item.messageParams?.place ?? "") as string).length <= 80);
});

test("the heat message key is recognised, and the setting is on by default", () => {
  assert.equal(isNotificationMessageKey("heat_near_place"), true);
  assert.equal(DEFAULT_NOTIFICATION_SETTINGS.heatWatchEnabled, true);
  assert.equal(DEFAULT_NOTIFICATION_SETTINGS.heatSyncedAt, null);
});

test("turning heat alerts off hides only heat alerts; other settings never hide them", () => {
  const items = [
    n({ id: "heat", source: "heat_watch", tier: "alert" }),
    n({ id: "official", source: "official_alert", tier: "alert" }),
    n({ id: "bill", source: "billing", tier: "alert" }),
  ];
  const off = visibleNotifications(
    items,
    { officialMinTier: "info", collaborationEnabled: true, heatWatchEnabled: false },
    HEAT_NOW,
  );
  assert.deepEqual(off.map((x) => x.id).sort(), ["bill", "official"]);

  // On, or not mentioned (older callers): shown, whatever the other two settings say.
  for (const heatWatchEnabled of [true, undefined]) {
    const on = visibleNotifications(
      items,
      { officialMinTier: "alert", collaborationEnabled: false, heatWatchEnabled },
      HEAT_NOW,
    );
    assert.ok(on.some((x) => x.id === "heat"));
  }
});

test("an informational-only official-alert setting does not hide heat alerts", () => {
  const items = [n({ id: "heat", source: "heat_watch", tier: "alert" })];
  assert.equal(
    visibleNotifications(items, { officialMinTier: "alert", collaborationEnabled: true }, HEAT_NOW)
      .length,
    1,
  );
});

// ---- desktopAlerts (system notifications in the Windows and Mac app) ----

test("desktopAlerts keeps unread critical and alert hazard notices, critical first then newest", () => {
  const items = [
    n({ id: "old-alert", tier: "alert", createdAt: "2026-10-13T08:00:00Z" }),
    n({ id: "new-alert", tier: "alert", createdAt: "2026-10-13T11:00:00Z" }),
    n({ id: "crit", tier: "critical", createdAt: "2026-10-13T09:00:00Z" }),
    n({ id: "heat", source: "heat_watch", tier: "alert", createdAt: "2026-10-13T11:30:00Z" }),
  ];
  assert.deepEqual(
    desktopAlerts(items, NOW).map((a) => a.id),
    ["crit", "heat", "new-alert", "old-alert"],
  );
});

test("desktopAlerts leaves out read, dismissed, informational, teammate and plan notices", () => {
  const items = [
    n({ id: "read", tier: "critical", readAt: "2026-10-13T11:00:00Z" }),
    n({ id: "gone", tier: "critical", dismissedAt: "2026-10-13T11:00:00Z" }),
    n({ id: "info", tier: "info" }),
    n({ id: "team", source: "collaboration", tier: "alert" }),
    n({ id: "bill", source: "billing", tier: "alert" }),
    n({ id: "kept", tier: "alert" }),
  ];
  assert.deepEqual(
    desktopAlerts(items, NOW).map((a) => a.id),
    ["kept"],
  );
});

test("desktopAlerts says how old each one is, shortens text and caps the list", () => {
  const long = "Tornado warning ".repeat(40);
  const first = desktopAlerts(
    [n({ id: "a", tier: "critical", title: long, body: long, createdAt: "2026-10-13T11:00:00Z" })],
    NOW,
  )[0];
  assert.ok(first);
  assert.equal(first.ageSeconds, 3600);
  assert.ok(first.title.length <= 100);
  assert.ok((first.body ?? "").length <= 200);

  // A time in the future (clock difference) is "just now", never negative.
  const future = desktopAlerts([n({ createdAt: "2026-10-13T13:00:00Z", tier: "alert" })], NOW)[0];
  assert.ok(future);
  assert.equal(future.ageSeconds, 0);

  const many = Array.from({ length: 25 }, (_, i) => n({ id: `n${i}`, tier: "alert" }));
  assert.equal(desktopAlerts(many, NOW).length, DESKTOP_ALERT_MAX_ITEMS);
});
