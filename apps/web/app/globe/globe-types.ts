import {
  globeFireWithCameraRing,
  globeMarkerColors,
} from "@world-vitality/design-tokens/globe-markers";
import type { FloodAlert, GlobeFire, GlobeFlood, PublicCamera } from "@world-vitality/hazard-feeds";

export type { FloodAlert, GlobeFire, GlobeFlood, PublicCamera };

/**
 * The Globe's shared, browser-safe shapes. They live apart from
 * `globe-viewer.tsx` so the instant flat-map preview, the page shell and the
 * server can all use them without pulling the 3D engine's module graph in.
 */
export interface GlobePin {
  id: string;
  label: string;
  latitude: number;
  longitude: number;
  /** Which workspace this pin belongs to — drives pin color and the
   *  "open in workspace" link, not fetched/rendered here directly. */
  workspaceKey: string;
  workspaceLabel: string;
  href: string;
}

export const WORKSPACE_PIN_COLOR: Record<string, string> = {
  agriculture: "#1d6e56", // --wv-color-accent-500, this app's core green
  insurance: "#b3401f", // --wv-color-critical-500
  "government-ngos": "#2563a8", // a distinct blue, matches the logo's globe
  // Disaster Monitoring's three point-based layers (BUILD_PLAN "STAGE
  // — GLOBE VIEW: DISASTER MONITORING LAYERS") get their own distinct
  // colors rather than sharing one, since a flood pin and a fire
  // detection pin next to each other on the map need to read as
  // different things at a glance.
  "disaster-monitoring-flood": "#2563a8", // same blue as water elsewhere in this app
  "disaster-monitoring-shelter": "#1d6e56", // same green as "safe"/positive elsewhere
  "disaster-monitoring-fire": "#d4652f", // --wv-color-critical-400, warm/urgent
};

export function pinColor(workspaceKey: string): string {
  return WORKSPACE_PIN_COLOR[workspaceKey] ?? "#666666";
}

/** What the person has opened on the Globe: a satellite heat detection, a flood event or a public camera. */
export type GlobeSelection =
  | { kind: "fire"; id: string }
  | { kind: "flood"; id: string }
  /** `fromFireId` is set when the camera was opened from a fire's "cameras nearby" list. */
  | { kind: "camera"; id: string; fromFireId?: string };

/**
 * Marker colours for the layers drawn from the live fire, flood and camera feeds. The values
 * live in `@world-vitality/design-tokens` (with a test that they stay apart for the common kinds
 * of colour blindness):
 *
 * - `FIRE_COLOR`: a satellite heat detection with no public camera near it.
 * - `FIRE_WITH_CAMERA_COLOR`: a heat detection with at least one public camera within
 *   `NEARBY_CAMERA_RADIUS_KM`, so its details can show a picture. It also gets a ring (see
 *   `FIRE_WITH_CAMERA_RING`), so the difference never rests on colour alone.
 * - `CAMERA_COLOR`: a public camera itself (a still picture only).
 * - `LIVE_CAMERA_COLOR`: a public camera whose agency also publishes live video. It is also drawn
 *   `LIVE_CAMERA_EXTRA_PX` larger, so the difference never rests on colour alone.
 */
export const FIRE_COLOR: string = globeMarkerColors.fire;
export const FIRE_WITH_CAMERA_COLOR: string = globeMarkerColors.fireWithCamera;
export const FLOOD_COLOR: string = globeMarkerColors.flood;
export const CAMERA_COLOR: string = globeMarkerColors.camera;
export const LIVE_CAMERA_COLOR: string = globeMarkerColors.liveCamera;
export const SELECTED_COLOR: string = globeMarkerColors.selected;

/** How many pixels larger than a plain camera dot a camera with live video is drawn. */
export const LIVE_CAMERA_EXTRA_PX = 3;

/** Whether the agency publishes live video for this camera (the panel then offers "Watch live video"). */
export function cameraHasLiveVideo(camera: Pick<PublicCamera, "liveVideoUrl">): boolean {
  return typeof camera.liveVideoUrl === "string" && camera.liveVideoUrl.length > 0;
}

/** The marker colour for a camera: pink when it has live video, the usual mint when it is a picture only. */
export function cameraMarkerColor(camera: Pick<PublicCamera, "liveVideoUrl">): string {
  return cameraHasLiveVideo(camera) ? LIVE_CAMERA_COLOR : CAMERA_COLOR;
}

/** The faint ring drawn around a heat detection that has a camera nearby (a shape cue as well as a colour). */
export const FIRE_WITH_CAMERA_RING: string = globeFireWithCameraRing;
/** How many pixels wider than the dot the ring is (on each side). */
export const FIRE_WITH_CAMERA_RING_EXTRA_PX = 5;

/** Whether a heat detection has at least one public camera within range (so the details can show a picture). */
export function fireHasCamera(fire: Pick<GlobeFire, "nearby">): boolean {
  return fire.nearby.length > 0;
}

/** The marker colour for a heat detection: purple when a public camera is near it, the usual orange-red when not. */
export function fireMarkerColor(fire: Pick<GlobeFire, "nearby">): string {
  return fireHasCamera(fire) ? FIRE_WITH_CAMERA_COLOR : FIRE_COLOR;
}

/** Marker diameter in pixels for a fire area: bigger where more detections were folded together. */
export function fireMarkerSize(count: number): number {
  return Math.round(7 + Math.min(7, Math.log2(Math.max(1, count))));
}

/** Marker diameter in pixels for a flood event: bigger for a higher GDACS alert level. */
export function floodMarkerSize(alert: FloodAlert): number {
  return alert === "red" ? 13 : alert === "orange" ? 10 : 8;
}

/** The marker id Cesium and the flat map use for a selection (`fire:…` / `camera:…`). */
export function markerId(selection: Pick<GlobeSelection, "kind" | "id">): string {
  return `${selection.kind}:${selection.id}`;
}
