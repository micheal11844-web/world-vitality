// World Vitality desktop app for Windows and Mac: a small, locked-down window
// around the live site, using the web view the computer already has (WebView2 on
// Windows, WebKit on Mac) instead of shipping a browser of its own. The rules for
// where the window may go are in `policy/` and are tested there.
//
// No Tauri commands are registered and no permissions are granted to the site, so
// the page being shown has no way to call into the app. The app updates itself from
// Rust only (see `start_update_checks`): the site cannot start, stop or answer an update.
// The same holds for alerts with the window closed (see `check_alerts`): the app asks
// the site, from inside its own window, and reads the answer back; the site never calls in.

// Keeps Windows from opening a console window behind the app.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::collections::HashSet;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

#[cfg(target_os = "macos")]
use tauri::menu::MenuItemKind;
#[cfg(not(target_os = "macos"))]
use tauri::menu::Submenu;
use tauri::menu::{CheckMenuItem, Menu, MenuItem, PredefinedMenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::webview::{DownloadEvent, NewWindowResponse};
use tauri::{
    AppHandle, CloseRequestApi, Manager, Url, WebviewUrl, WebviewWindow, WebviewWindowBuilder,
    WindowEvent,
};
use tauri_plugin_autostart::{MacosLauncher, ManagerExt as AutostartExt};
use tauri_plugin_dialog::{DialogExt, MessageDialogButtons, MessageDialogKind};
use tauri_plugin_notification::NotificationExt;
use tauri_plugin_updater::UpdaterExt;
use tauri_plugin_window_state::StateFlags;
use world_vitality_policy::alerts::{self, Poll};
use world_vitality_policy::{self as policy, Os, Route, Router};

const WINDOW: &str = "main";
const APP_NAME: &str = "World Vitality";
const TRAY_ID: &str = "main";

/// The first look for a newer version waits, so starting the app is never slowed down
/// by it; after that the app looks again every few hours while it stays open.
const FIRST_UPDATE_CHECK_AFTER: Duration = Duration::from_secs(30);
const UPDATE_CHECK_EVERY: Duration = Duration::from_secs(6 * 60 * 60);

/// Ids of the items in the app's own menu (the tray menu has its own, see `enable_tray`).
const MENU_CHECK_UPDATES: &str = "check-for-updates";
#[cfg(not(target_os = "macos"))]
const MENU_ABOUT: &str = "about";

/// One explanation at a time: a Google sign-in can start several navigations.
static EXPLAINING: AtomicBool = AtomicBool::new(false);

/// One look for a newer version at a time: the regular one and one the person asks for from the
/// Help menu must not run (or ask their question) on top of each other.
static CHECKING_FOR_UPDATE: AtomicBool = AtomicBool::new(false);

fn open_in_browser(target: &str) {
    // Only addresses the policy has already accepted (https or mailto) get here.
    let _ = open::that(target);
}

fn main_window(app: &AppHandle) -> Option<WebviewWindow> {
    app.get_webview_window(WINDOW)
}

/// Google refuses sign-in inside an app window, so say so instead of showing its error.
fn explain_google_sign_in(app: &AppHandle, site: String) {
    if EXPLAINING.swap(true, Ordering::SeqCst) {
        return;
    }
    let mut dialog = app
        .dialog()
        .message(
            "Google doesn’t allow sign-in inside an app window like this one. Sign in here with your email and password, or sign in on the website.",
        )
        .title("Google sign-in isn’t available in the desktop app yet")
        .kind(MessageDialogKind::Info)
        .buttons(MessageDialogButtons::OkCancelCustom(
            "Open the website".into(),
            "OK".into(),
        ));
    if let Some(window) = main_window(app) {
        dialog = dialog.parent(&window);
    }
    dialog.show(move |open_site| {
        EXPLAINING.store(false, Ordering::SeqCst);
        if open_site {
            open_in_browser(&site);
        }
    });
}

/// Downloads go to the Downloads folder; say where, since nothing else tells the person.
fn tell_download_result(app: &AppHandle, saved: Option<PathBuf>, success: bool) {
    let (message, buttons, folder) = match (success, saved) {
        (true, Some(path)) => {
            let name = path
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| "The file".into());
            (
                format!("{name} was saved to your Downloads folder."),
                MessageDialogButtons::OkCancelCustom("Show in folder".into(), "OK".into()),
                path.parent().map(|p| p.to_path_buf()),
            )
        }
        _ => (
            "The download didn’t finish. Please try again.".to_string(),
            MessageDialogButtons::Ok,
            None,
        ),
    };
    let mut dialog = app
        .dialog()
        .message(message)
        .title(APP_NAME)
        .kind(MessageDialogKind::Info)
        .buttons(buttons);
    if let Some(window) = main_window(app) {
        dialog = dialog.parent(&window);
    }
    dialog.show(move |show_folder| {
        if show_folder {
            if let Some(folder) = folder {
                let _ = open::that(folder);
            }
        }
    });
}

fn build_window(app: &AppHandle, visible: bool) -> tauri::Result<WebviewWindow> {
    let app_url = policy::resolve_app_url(std::env::var("WV_APP_URL").ok().as_deref());
    let router = Router::new(&app_url);
    let version = app.package_info().version.to_string();
    let site = app_url.as_str().to_owned();

    let navigation_router = router.clone();
    let navigation_app = app.clone();
    let navigation_site = site.clone();

    let new_window_router = router.clone();
    let new_window_app = app.clone();
    let new_window_site = site.clone();

    let download_router = router;
    let download_app = app.clone();
    let last_download: Arc<Mutex<Option<PathBuf>>> = Arc::new(Mutex::new(None));

    let start = WebviewUrl::App(policy::start_page(&app_url).into());

    let window = WebviewWindowBuilder::new(app, WINDOW, start)
        .title(APP_NAME)
        // Hidden only when started at sign-in with background running on (see `alerts::start_hidden`).
        .visible(visible)
        .inner_size(1280.0, 860.0)
        .min_inner_size(800.0, 600.0)
        .center()
        .user_agent(&policy::user_agent(Os::current(), &version))
        // Windows: let the page use HTML5 drag and drop, and Ctrl +/- to zoom.
        .disable_drag_drop_handler()
        .zoom_hotkeys_enabled(cfg!(target_os = "windows"))
        // Whole-window navigation: the app's own pages and the site stay; Google
        // sign-in is explained; other web and email links open in the person's
        // browser; everything else (file:, javascript:, custom schemes) is refused.
        .on_navigation(move |url: &Url| {
            let target = url.as_str();
            if policy::is_local_page(target) {
                return true;
            }
            match navigation_router.route(target) {
                Route::Inside => true,
                Route::Google => {
                    explain_google_sign_in(&navigation_app, navigation_site.clone());
                    false
                }
                Route::Browser => {
                    open_in_browser(target);
                    false
                }
                Route::Blocked => false,
            }
        })
        // window.open and target="_blank": never a second app window. A link to the
        // site opens here; the rest is handled as above.
        .on_new_window(move |url, _features| {
            match new_window_router.route(url.as_str()) {
                Route::Inside => {
                    if let Some(window) = main_window(&new_window_app) {
                        let _ = window.navigate(url);
                    }
                }
                Route::Google => explain_google_sign_in(&new_window_app, new_window_site.clone()),
                Route::Browser => open_in_browser(url.as_str()),
                Route::Blocked => {}
            }
            NewWindowResponse::Deny
        })
        // Only files the site itself makes (its own downloads and `blob:` exports).
        .on_download(move |_webview, event| match event {
            DownloadEvent::Requested { url, destination } => {
                if !download_router.is_app_url(url.as_str()) {
                    return false;
                }
                if let Ok(mut last) = last_download.lock() {
                    *last = Some(destination.clone());
                }
                true
            }
            DownloadEvent::Finished { success, .. } => {
                let saved = last_download.lock().ok().and_then(|mut last| last.take());
                tell_download_result(&download_app, saved, success);
                true
            }
            _ => true,
        })
        .build()?;

    // Closing the window: with background running on it only hides (the app keeps checking for
    // alerts from the tray); otherwise it closes and the app quits, as before.
    let close_app = app.clone();
    window.on_window_event(move |event| {
        if let WindowEvent::CloseRequested { api, .. } = event {
            handle_close(&close_app, api);
        }
    });
    Ok(window)
}

/// Shows a question with two buttons and waits for the answer (`true` for the first).
/// Blocks, so it is only called from a thread that is allowed to wait (not the main one).
fn ask(app: &AppHandle, title: &str, message: String, yes: &str, no: &str) -> bool {
    let mut dialog = app
        .dialog()
        .message(message)
        .title(title)
        .kind(MessageDialogKind::Info)
        .buttons(MessageDialogButtons::OkCancelCustom(yes.into(), no.into()));
    if let Some(window) = main_window(app) {
        dialog = dialog.parent(&window);
    }
    dialog.blocking_show()
}

/// Where to look for a newer version, and the version the person last said "Later" to.
struct Updates {
    /// `None` when this copy does not update itself (see `policy::updates_enabled`).
    endpoint: Option<Url>,
    declined: Arc<Mutex<Option<String>>>,
}

impl Updates {
    fn new(app_url: &Url) -> Self {
        let endpoint = if policy::updates_enabled(app_url) {
            Url::parse(&policy::update_endpoint(app_url)).ok()
        } else {
            None
        };
        Updates {
            endpoint,
            declined: Arc::new(Mutex::new(None)),
        }
    }
}

/// Who started a look for a newer version. The regular background look stays quiet unless there
/// is something to offer; one the person asked for from the Help menu always answers.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Check {
    Background,
    Asked,
}

/// Clears `CHECKING_FOR_UPDATE` when a look ends, however it ends.
struct CheckingGuard;

impl Drop for CheckingGuard {
    fn drop(&mut self) {
        CHECKING_FOR_UPDATE.store(false, Ordering::SeqCst);
    }
}

/// A short message with an OK button; waits until it is closed (not for the main thread).
fn tell(app: &AppHandle, title: &str, message: String) {
    let mut dialog = app
        .dialog()
        .message(message)
        .title(title)
        .kind(MessageDialogKind::Info)
        .buttons(MessageDialogButtons::Ok);
    if let Some(window) = main_window(app) {
        dialog = dialog.parent(&window);
    }
    dialog.blocking_show();
}

async fn say(app: &AppHandle, title: &str, message: String) {
    let app = app.clone();
    let title = title.to_string();
    let _ = tauri::async_runtime::spawn_blocking(move || tell(&app, &title, message)).await;
}

/// The message with a button to the downloads page, for when the app cannot update itself.
async fn offer_downloads_page(app: &AppHandle, title: &str, message: &str) {
    let question_app = app.clone();
    let title = title.to_string();
    let message = message.to_string();
    let get_it = tauri::async_runtime::spawn_blocking(move || {
        ask(
            &question_app,
            &title,
            message,
            "Open the downloads page",
            "Not now",
        )
    })
    .await
    .unwrap_or(false);
    if get_it {
        open_in_browser(policy::DOWNLOADS_URL);
    }
}

/// Looks for a newer version once. In the background, not finding one, or not being able to
/// look (offline, the site busy), is quiet: nobody needs to hear about it. When the person asked
/// from the Help menu, every outcome gets an answer. A newer version is offered with a plain
/// question; "Later" is remembered until the app is started again (and a person who asks again
/// is asked again).
async fn check_for_update(
    app: &AppHandle,
    endpoint: &Url,
    declined: &Arc<Mutex<Option<String>>>,
    how: Check,
) {
    let asked = how == Check::Asked;
    if CHECKING_FOR_UPDATE.swap(true, Ordering::SeqCst) {
        if asked {
            say(
                app,
                APP_NAME,
                "A look for a new version is already under way. Please try again in a moment."
                    .to_string(),
            )
            .await;
        }
        return;
    }
    let _guard = CheckingGuard;

    let could_not_look = "The app couldn’t check for a new version just now. Please check that you are online and try again in a little while.".to_string();
    let updater = match app
        .updater_builder()
        .endpoints(vec![endpoint.clone()])
        .and_then(|builder| builder.build())
    {
        Ok(updater) => updater,
        Err(_) => {
            if asked {
                say(app, APP_NAME, could_not_look).await;
            }
            return;
        }
    };
    let update = match updater.check().await {
        Ok(Some(update)) => update,
        Ok(None) => {
            if asked {
                say(
                    app,
                    APP_NAME,
                    format!(
                        "You have the newest version ({}).",
                        app.package_info().version
                    ),
                )
                .await;
            }
            return;
        }
        Err(_) => {
            if asked {
                say(app, APP_NAME, could_not_look).await;
            }
            return;
        }
    };

    if !asked {
        let already_declined = declined.lock().ok().and_then(|d| d.clone());
        if !policy::should_offer_update(&update.version, already_declined.as_deref()) {
            return;
        }
    }

    let question_app = app.clone();
    let version = update.version.clone();
    let install = tauri::async_runtime::spawn_blocking(move || {
        ask(
            &question_app,
            "A new version of World Vitality is ready",
            format!(
                "Version {version} is ready to install. The app closes for a moment and opens again by itself."
            ),
            "Install and restart",
            "Later",
        )
    })
    .await
    .unwrap_or(false);
    if !install {
        if let Ok(mut declined) = declined.lock() {
            *declined = Some(update.version.clone());
        }
        return;
    }

    let window = main_window(app);
    if let Some(window) = &window {
        let _ = window.set_title(&format!("{APP_NAME} — updating…"));
    }
    // On Windows the installer takes over and closes this app itself; on a Mac the
    // new copy is put in place and the app restarts here.
    match update.download_and_install(|_, _| {}, || {}).await {
        Ok(()) => app.restart(),
        Err(_) => {
            if let Some(window) = &window {
                let _ = window.set_title(APP_NAME);
            }
            offer_downloads_page(
                app,
                "The update didn’t install",
                "Your copy still works as before. You can get the newest version from the downloads page.",
            )
            .await;
        }
    }
}

/// Starts the background look for updates (only against a secure site, see
/// `policy::updates_enabled`). Everything runs in Rust; no page can call it.
fn start_update_checks(app: AppHandle) {
    let (endpoint, declined) = {
        let updates = app.state::<Updates>();
        (updates.endpoint.clone(), updates.declined.clone())
    };
    let Some(endpoint) = endpoint else {
        return;
    };
    tauri::async_runtime::spawn(async move {
        tokio::time::sleep(FIRST_UPDATE_CHECK_AFTER).await;
        loop {
            check_for_update(&app, &endpoint, &declined, Check::Background).await;
            tokio::time::sleep(UPDATE_CHECK_EVERY).await;
        }
    });
}

/// "Check for updates…" in the Help menu: looks now and always answers.
fn check_for_updates_now(app: &AppHandle) {
    let (endpoint, declined) = {
        let updates = app.state::<Updates>();
        (updates.endpoint.clone(), updates.declined.clone())
    };
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        match endpoint {
            Some(endpoint) => check_for_update(&app, &endpoint, &declined, Check::Asked).await,
            None => {
                offer_downloads_page(
                    &app,
                    APP_NAME,
                    "This copy of the app isn’t set up to update itself. You can get the newest version from the downloads page.",
                )
                .await
            }
        }
    });
}

/// The app's own menu. Mac keeps its standard menu (About with the version, Edit with copy and
/// paste, Window, ...) and gets "Check for updates…" in Help. Windows has no menu bar otherwise,
/// so it gets a small one with Help only. Nothing here is reachable from the page.
fn build_menu(app: &AppHandle) -> tauri::Result<Menu<tauri::Wry>> {
    let check = MenuItem::with_id(
        app,
        MENU_CHECK_UPDATES,
        "Check for updates…",
        true,
        None::<&str>,
    )?;
    #[cfg(target_os = "macos")]
    {
        let menu = Menu::default(app)?;
        if let Some(MenuItemKind::Submenu(help)) = menu.get(tauri::menu::HELP_SUBMENU_ID) {
            help.append(&check)?;
        }
        Ok(menu)
    }
    #[cfg(not(target_os = "macos"))]
    {
        let about = MenuItem::with_id(
            app,
            MENU_ABOUT,
            format!("About {APP_NAME}"),
            true,
            None::<&str>,
        )?;
        let help = Submenu::with_items(app, "&Help", true, &[&about, &check])?;
        Menu::with_items(app, &[&help])
    }
}

/// "About World Vitality" (Windows; the Mac menu already has its own): the version number, which
/// is what a person needs to say which copy they have.
#[cfg(not(target_os = "macos"))]
fn show_about(app: &AppHandle) {
    let version = app.package_info().version.to_string();
    let mut dialog = app
        .dialog()
        .message(format!(
            "Version {version}\n\nThis app shows the live World Vitality website, so the website changes by itself. The app itself updates when a new version is offered; use Help, then Check for updates, to look now."
        ))
        .title(format!("About {APP_NAME}"))
        .kind(MessageDialogKind::Info)
        .buttons(MessageDialogButtons::Ok);
    if let Some(window) = main_window(app) {
        dialog = dialog.parent(&window);
    }
    dialog.show(|_| {});
}

// ---------------------------------------------------------------------------------------------
// Running in the background, and alerts with the window closed (Decision #042).
// ---------------------------------------------------------------------------------------------

/// What the app remembers between runs about background running (one small file in its data
/// folder). The rules for it are in `policy::alerts`.
struct Background {
    state: Mutex<alerts::State>,
    path: PathBuf,
}

impl Background {
    fn load(path: PathBuf) -> Self {
        let state = std::fs::read_to_string(&path)
            .map(|raw| alerts::State::parse(&raw))
            .unwrap_or_default();
        Background {
            state: Mutex::new(state),
            path,
        }
    }

    fn snapshot(&self) -> alerts::State {
        self.state.lock().map(|s| s.clone()).unwrap_or_default()
    }

    /// Changes the state and saves it. Not being able to save is not worth bothering the person
    /// about: the app just asks again next time.
    fn change(&self, edit: impl FnOnce(&mut alerts::State)) {
        let Ok(mut state) = self.state.lock() else {
            return;
        };
        edit(&mut state);
        if let Some(folder) = self.path.parent() {
            let _ = std::fs::create_dir_all(folder);
        }
        let _ = std::fs::write(&self.path, state.to_json());
    }
}

fn background(app: &AppHandle) -> tauri::State<'_, Background> {
    app.state::<Background>()
}

fn now_seconds() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

fn show_main_window(app: &AppHandle) {
    if let Some(window) = main_window(app) {
        let _ = window.unminimize();
        let _ = window.show();
        let _ = window.set_focus();
    }
}

fn notify(app: &AppHandle, title: &str, body: &str) {
    let _ = app.notification().builder().title(title).body(body).show();
}

fn autostart_enabled(app: &AppHandle) -> bool {
    app.autolaunch().is_enabled().unwrap_or(false)
}

/// Turns "start when I sign in" on or off and returns what it is now.
fn set_autostart(app: &AppHandle, on: bool) -> bool {
    let manager = app.autolaunch();
    let _ = if on {
        manager.enable()
    } else {
        manager.disable()
    };
    manager.is_enabled().unwrap_or(false)
}

/// The icon in the tray (Windows) or menu bar (Mac). Left click opens the window; the menu has
/// the other things. Not being able to make it is reported to the caller, which then does not
/// hide the window: a hidden window with no icon would be unreachable.
fn enable_tray(app: &AppHandle) -> tauri::Result<()> {
    if app.tray_by_id(TRAY_ID).is_some() {
        return Ok(());
    }
    let open = MenuItem::with_id(app, "open", "Open World Vitality", true, None::<&str>)?;
    let login = CheckMenuItem::with_id(
        app,
        "login",
        "Start when I sign in to this computer",
        true,
        autostart_enabled(app),
        None::<&str>,
    )?;
    let stop = MenuItem::with_id(
        app,
        "stop",
        "Stop running in the background",
        true,
        None::<&str>,
    )?;
    let quit = MenuItem::with_id(app, "quit", "Quit World Vitality", true, None::<&str>)?;
    let separator = PredefinedMenuItem::separator(app)?;
    let menu = Menu::with_items(app, &[&open, &login, &separator, &stop, &quit])?;

    let login_item = login.clone();
    let mut builder = TrayIconBuilder::with_id(TRAY_ID)
        .tooltip(APP_NAME)
        .menu(&menu)
        .show_menu_on_left_click(false)
        .on_menu_event(move |app, event| match event.id().as_ref() {
            "open" => show_main_window(app),
            "login" => {
                let now_on = set_autostart(app, !autostart_enabled(app));
                let _ = login_item.set_checked(now_on);
            }
            "stop" => stop_background(app),
            "quit" => app.exit(0),
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                show_main_window(tray.app_handle());
            }
        });
    if let Some(icon) = app.default_window_icon() {
        builder = builder.icon(icon.clone());
    }
    builder.build(app)?;
    Ok(())
}

fn set_tray_tooltip(app: &AppHandle, text: &str) {
    if let Some(tray) = app.tray_by_id(TRAY_ID) {
        let _ = tray.set_tooltip(Some(text));
    }
}

/// "Stop running in the background" from the tray: back to the app behaving as it did before. The
/// window is shown first so the app is never left running with nothing to click on.
fn stop_background(app: &AppHandle) {
    background(app).change(|state| state.background = Some(false));
    set_autostart(app, false);
    app.remove_tray_by_id(TRAY_ID);
    show_main_window(app);
}

/// The window's close button. With background running on (and the tray icon there to bring the
/// window back) it only hides. Undecided, and signed in, it asks once. Anything else closes.
fn handle_close(app: &AppHandle, api: &CloseRequestApi) {
    let state = background(app).snapshot();
    if state.running_in_background() {
        if app.tray_by_id(TRAY_ID).is_some() {
            api.prevent_close();
            if let Some(window) = main_window(app) {
                let _ = window.hide();
            }
        }
        return;
    }
    // The cookie check below needs a thread that may wait, so this first check does not look at
    // cookies: it only skips the question when it would not be asked anyway.
    if !alerts::should_ask(&state, true, now_seconds()) {
        return;
    }
    api.prevent_close();
    let app = app.clone();
    std::thread::spawn(move || ask_to_keep_running(&app));
}

/// Asked once, when a signed-in person first closes the window: keep running for alerts? Running on
/// its own thread because it waits for an answer.
fn ask_to_keep_running(app: &AppHandle) {
    let app_url = policy::resolve_app_url(std::env::var("WV_APP_URL").ok().as_deref());
    // Only whether a sign-in cookie exists is looked at, never what is in it.
    let signed_in = main_window(app)
        .and_then(|window| window.cookies_for_url(app_url.clone()).ok())
        .map(|cookies| alerts::is_signed_in(cookies.iter().map(|c| c.name())))
        .unwrap_or(false);
    if !signed_in {
        // Nobody to send alerts to: close as the person asked. Not recorded, so a later close
        // after signing in still gets the question.
        app.exit(0);
        return;
    }
    let keep = ask(
        app,
        "Keep World Vitality running?",
        "World Vitality can keep running in the background, with an icon in your system tray, and \
         show a notification when a new critical or alert-level notice arrives for you, such as an \
         official weather alert or satellite heat near a place you saved.\n\n\
         Alerts come from public sources and can arrive late or be incomplete, and they are only \
         available where World Vitality has a source for your place. Never rely on them alone in an \
         emergency: follow your local authorities.\n\n\
         You can stop this any time from the tray icon."
            .to_string(),
        "Keep running",
        "Quit",
    );
    if !keep {
        background(app).change(|state| state.declined_at = Some(now_seconds()));
        app.exit(0);
        return;
    }
    match enable_tray(app) {
        Ok(()) => {
            background(app).change(|state| {
                state.background = Some(true);
                state.declined_at = None;
            });
            if let Some(window) = main_window(app) {
                let _ = window.hide();
            }
            notify(
                app,
                "World Vitality is still running",
                "Look for its icon in the tray. Click it to open the app again.",
            );
        }
        Err(_) => {
            // No tray icon means no way back to a hidden window: quit as usual instead.
            app.exit(0);
        }
    }
}

/// Asks the site for the person's alerts from inside the app's own window and shows a system
/// notification for new ones. The window's own cookies and cookie refresh do all the signing in;
/// the app never reads or sends them. See `policy::alerts` for what is trusted (nothing) and shown.
async fn check_alerts(app: &AppHandle, app_url: &Url) {
    let Some(window) = main_window(app) else {
        return;
    };
    if window.eval(alerts::start_script(app_url)).is_err() {
        return;
    }
    // The answer arrives in the page a moment later; look a few times before giving up.
    for _ in 0..6 {
        tokio::time::sleep(Duration::from_secs(5)).await;
        let Some(raw) = read_page_answer(&window).await else {
            return;
        };
        match alerts::parse_poll(&raw) {
            Poll::Pending => continue,
            Poll::Alerts(items) => {
                set_tray_tooltip(app, APP_NAME);
                handle_alerts(app, &window, &items);
                return;
            }
            Poll::SignedOut => {
                set_tray_tooltip(app, "World Vitality — sign in to get alerts");
                return;
            }
            Poll::WrongPage | Poll::Failed => return,
        }
    }
}

async fn read_page_answer(window: &WebviewWindow) -> Option<String> {
    let (sender, receiver) = tokio::sync::oneshot::channel::<String>();
    let sender = Mutex::new(Some(sender));
    window
        .eval_with_callback(alerts::READ_SCRIPT, move |raw| {
            if let Ok(mut slot) = sender.lock() {
                if let Some(sender) = slot.take() {
                    let _ = sender.send(raw);
                }
            }
        })
        .ok()?;
    tokio::time::timeout(Duration::from_secs(5), receiver)
        .await
        .ok()?
        .ok()
}

fn handle_alerts(app: &AppHandle, window: &WebviewWindow, items: &[alerts::Alert]) {
    let seen: HashSet<String> = background(app).snapshot().seen.into_iter().collect();
    let plan = alerts::plan(items, &seen);
    if plan.remember.is_empty() {
        return;
    }
    background(app).change(|state| alerts::remember(&mut state.seen, &plan.remember));
    // Someone looking at the window already sees the bell: remember, but do not interrupt.
    let looking = window.is_visible().unwrap_or(false)
        && window.is_focused().unwrap_or(false)
        && !window.is_minimized().unwrap_or(false);
    if looking {
        return;
    }
    if let Some((title, body)) = alerts::toast_text(&plan) {
        notify(app, &title, &body);
    }
}

/// The background loop. It always runs, but only asks while background running is on, so turning
/// it on or off from the tray needs no restart.
fn start_alert_checks(app: AppHandle, app_url: Url) {
    tauri::async_runtime::spawn(async move {
        tokio::time::sleep(Duration::from_secs(alerts::FIRST_POLL_AFTER_SECONDS)).await;
        loop {
            if background(&app).snapshot().running_in_background() {
                check_alerts(&app, &app_url).await;
            }
            tokio::time::sleep(Duration::from_secs(alerts::POLL_EVERY_SECONDS)).await;
        }
    });
}

fn main() {
    let app = tauri::Builder::default()
        .menu(build_menu)
        .on_menu_event(|app, event| match event.id().as_ref() {
            MENU_CHECK_UPDATES => check_for_updates_now(app),
            #[cfg(not(target_os = "macos"))]
            MENU_ABOUT => show_about(app),
            _ => {}
        })
        // Must be first: a second launch brings the first window forward and quits.
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            show_main_window(app);
        }))
        // Remembers the window's size, position and maximised state.
        .plugin(
            tauri_plugin_window_state::Builder::default()
                .with_state_flags(StateFlags::SIZE | StateFlags::POSITION | StateFlags::MAXIMIZED)
                .build(),
        )
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        // Rust-side only: no permission is given to the page, so it cannot show a notification
        // or change the start-at-sign-in setting itself.
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_autostart::init(
            MacosLauncher::LaunchAgent,
            Some(vec![alerts::BACKGROUND_FLAG]),
        ))
        .setup(|app| {
            let handle = app.handle();
            let data_folder = handle
                .path()
                .app_data_dir()
                .unwrap_or_else(|_| std::env::temp_dir().join("world-vitality"));
            app.manage(Background::load(data_folder.join("background.json")));

            let args: Vec<String> = std::env::args().collect();
            let hidden = alerts::start_hidden(&args, &background(handle).snapshot());
            let window = build_window(handle, !hidden)?;
            if background(handle).snapshot().running_in_background() && enable_tray(handle).is_err()
            {
                // No tray icon: never leave the window hidden with nothing to click on.
                let _ = window.show();
            }

            let app_url = policy::resolve_app_url(std::env::var("WV_APP_URL").ok().as_deref());
            app.manage(Updates::new(&app_url));
            start_update_checks(handle.clone());
            start_alert_checks(handle.clone(), app_url);
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("World Vitality could not start");

    app.run(|app_handle, event| {
        // Mac: clicking the Dock icon while the window is hidden brings it back.
        #[cfg(target_os = "macos")]
        if let tauri::RunEvent::Reopen { .. } = event {
            show_main_window(app_handle);
        }
        #[cfg(not(target_os = "macos"))]
        let _ = (app_handle, event);
    });
}
