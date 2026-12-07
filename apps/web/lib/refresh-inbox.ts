import type { Notification } from "@world-vitality/identity-service";
import { logApplication } from "./logger";
import { startHeatWatch } from "./heat-watch";
import { loadInbox, syncOfficialAlerts } from "./notification-sync";

/**
 * Brings a signed-in person's alerts up to date and returns what they should currently see.
 * Shared by the two things that poll: the header bell (`/api/notifications/summary`) and the
 * Windows and Mac app running in the background (`/api/notifications/recent`), so both look at
 * the same data and are throttled by the same per-person intervals.
 *
 * A failure to check the official source or satellite heat never hides what is already in the
 * inbox (each is logged as `<logPrefix>_sync_failed` / `<logPrefix>_heat_failed`); only a failure
 * to read the inbox itself throws.
 */
export async function refreshInbox(userId: string, logPrefix: string): Promise<Notification[]> {
  try {
    await syncOfficialAlerts(userId);
  } catch (err) {
    // A sync failure must not hide what is already in the inbox.
    logApplication.error(`${logPrefix}_sync_failed`, err);
  }
  try {
    // Satellite heat near the person's saved places: the slow part runs after the answer is
    // sent (see `heat-watch.ts`), so a poll never waits for it.
    await startHeatWatch(userId);
  } catch (err) {
    logApplication.error(`${logPrefix}_heat_failed`, err);
  }
  const { visible } = await loadInbox(userId);
  return visible;
}
