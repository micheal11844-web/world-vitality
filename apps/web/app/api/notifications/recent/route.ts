import { NextResponse } from "next/server";
import { desktopAlerts } from "@world-vitality/identity-service";
import { getSessionUserId } from "../../../../lib/get-session-user-id";
import { logApplication } from "../../../../lib/logger";
import { refreshInbox } from "../../../../lib/refresh-inbox";

export const dynamic = "force-dynamic";
// Same budget as the bell's summary: the slow satellite-heat part runs after the answer.
export const maxDuration = 30;

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * What the Windows and Mac app may show as a system notification while its window is closed
 * (docs/runbooks/native-apps.md, "Alerts with the window closed"; Decision #042).
 *
 * The app asks this from inside its own signed-in web view, exactly as the header bell asks
 * `/api/notifications/summary`, so it uses the same session and the same cookie refresh (this path
 * is under the `/api/notifications` middleware match on purpose). Asking also brings the person's
 * official alerts and satellite-heat check up to date, which is what lets an alert arrive while no
 * window is open.
 *
 * Only unread critical or alert-level hazard notices are returned (`desktopAlerts`), with the
 * notification's own text, only shortened, and already narrowed by the person's own settings.
 * Always HTTP 200 (`signedIn: false` for an anonymous caller), like the bell, so a signed-out
 * app has nothing to log as an error.
 */
export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ signedIn: false }, { headers: NO_STORE });
  }

  try {
    const visible = await refreshInbox(userId, "notification_recent");
    return NextResponse.json(
      { signedIn: true, items: desktopAlerts(visible, new Date()) },
      { headers: NO_STORE },
    );
  } catch (err) {
    logApplication.error("notification_recent_failed", err);
    return NextResponse.json({ signedIn: true, degraded: true }, { headers: NO_STORE });
  }
}
