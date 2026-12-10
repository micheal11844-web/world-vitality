/**
 * The colours of the markers on the Globe, kept here (not in the page's own code) so a test can
 * check that they stay easy to tell apart, including for people with red-green or blue-yellow
 * colour blindness. See `__tests__/globe-markers.test.ts` before changing any of them.
 *
 * - `fire`: a satellite heat detection with no public camera near it.
 * - `fireWithCamera`: a heat detection with at least one public camera within range. A deep
 *   blue-violet on purpose: a lighter purple (#a855f7) looks the same as the flood blue to a
 *   person with red-green colour blindness.
 * - `flood`: a GDACS flood event.
 * - `camera`: a public camera (a still picture only).
 * - `liveCamera`: a public camera whose agency also publishes live video. A rose-pink on purpose:
 *   a pale or neon pink (#ff5aa5, #ff3da8) comes too close to the camera mint or the heat orange
 *   for someone with red-green or blue-yellow colour blindness, and a dark one would vanish on the
 *   dark globe. It is also drawn larger than a plain camera, so it never rests on colour alone.
 * - `selected`: whatever the person has opened.
 */
export const globeMarkerColors = {
  fire: "#e8501a",
  fireWithCamera: "#7c1fff",
  flood: "#2f7fe6",
  camera: "#4dffc9",
  liveCamera: "#dc4fa0",
  selected: "#ffd23f",
} as const;

/** The faint ring around a heat detection that has a camera nearby (the same purple, see-through), a shape cue that does not rest on colour. */
export const globeFireWithCameraRing = "rgba(124, 31, 255, 0.35)";
