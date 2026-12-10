import type * as CesiumTypes from "cesium";
import {
  CAMERA_COLOR,
  FIRE_WITH_CAMERA_RING,
  FIRE_WITH_CAMERA_RING_EXTRA_PX,
  FLOOD_COLOR,
  LIVE_CAMERA_COLOR,
  LIVE_CAMERA_EXTRA_PX,
  SELECTED_COLOR,
  cameraHasLiveVideo,
  fireHasCamera,
  fireMarkerColor,
  fireMarkerSize,
  floodMarkerSize,
  type GlobeFire,
  type GlobeFlood,
  type GlobeSelection,
  type PublicCamera,
} from "./globe-types";

export interface MarkerLayer {
  /** Highlights one marker (`null` clears it). */
  setSelected(selection: Pick<GlobeSelection, "kind" | "id"> | null): void;
  /** Moves the camera closer to a marker, unless it is already near. */
  flyTo(selection: Pick<GlobeSelection, "kind" | "id">): void;
  destroy(): void;
}

const CAMERA_SIZE = 7;
/** How far from a marker (in pixels) a click still counts as hitting it. Small dots are hard to hit on a touch screen. */
const PICK_SIZE_PX = 14;
/** The same, for a finger: a fingertip covers about 44 px, so a tap near a dot is a tap on it. */
const TOUCH_PICK_SIZE_PX = 44;

/** Whether the main way of pointing is a finger (a touch screen) rather than a mouse. */
function pointerIsCoarse(): boolean {
  try {
    return window.matchMedia("(pointer: coarse)").matches;
  } catch {
    return false;
  }
}
const FIRE_FLY_HEIGHT_M = 2_000_000;
/** A flood event is a point in the middle of a large area, so the view stays wider than for a fire. */
const FLOOD_FLY_HEIGHT_M = 3_000_000;
const CAMERA_FLY_HEIGHT_M = 1_200_000;

interface Entry {
  point: CesiumTypes.PointPrimitive;
  baseSize: number;
  baseColor: CesiumTypes.Color;
  latitude: number;
  longitude: number;
  height: number;
}

/**
 * Draws the fire areas, flood events and public cameras as one batch of points and turns a
 * click on one into `onSelect`. Thousands of markers are drawn this way
 * (a point collection) instead of one `Entity` each: entities carry far more
 * per-item cost and would make the globe heavy to open and to turn.
 *
 * A heat detection with a public camera near it is purple (a plain one is orange-red) and
 * has a faint ring around it. The rings are added first, so they sit under every dot, and
 * they have no id, so a click never lands on one.
 *
 * Cameras are added next (a camera with live video is pink and a little larger, and drawn over
 * the plain mint ones), then floods, then fires, so a fire is drawn on top
 * where they overlap. Marker ids are `fire:<id>` / `flood:<id>` / `camera:<id>`.
 */
export function addMarkerLayer(
  Cesium: typeof CesiumTypes,
  viewer: CesiumTypes.Viewer,
  {
    fires,
    floods = [],
    cameras,
    onSelect,
  }: {
    fires: readonly GlobeFire[];
    floods?: readonly GlobeFlood[];
    cameras: readonly PublicCamera[];
    onSelect: (selection: GlobeSelection) => void;
  },
): MarkerLayer {
  const points = viewer.scene.primitives.add(new Cesium.PointPrimitiveCollection());
  const entries = new Map<string, Entry>();
  // One Cesium colour per CSS colour, shared by every marker of that colour.
  const colorCache = new Map<string, CesiumTypes.Color>();
  const colorOf = (css: string) => {
    let color = colorCache.get(css);
    if (!color) {
      color = Cesium.Color.fromCssColorString(css);
      colorCache.set(css, color);
    }
    return color;
  };
  const ringColor = colorOf(FIRE_WITH_CAMERA_RING);
  const cameraColor = colorOf(CAMERA_COLOR);
  const liveCameraColor = colorOf(LIVE_CAMERA_COLOR);
  const floodColor = colorOf(FLOOD_COLOR);
  const selectedColor = colorOf(SELECTED_COLOR);
  // Far away, dots shrink so thousands of them do not smear into one patch.
  const scale = new Cesium.NearFarScalar(1_500_000, 1, 15_000_000, 0.55);

  const add = (
    id: string,
    latitude: number,
    longitude: number,
    size: number,
    color: CesiumTypes.Color,
    height: number,
  ) => {
    const point = points.add({
      id,
      position: Cesium.Cartesian3.fromDegrees(longitude, latitude),
      pixelSize: size,
      color,
      outlineColor: Cesium.Color.WHITE,
      outlineWidth: 1.5,
      scaleByDistance: scale,
    });
    entries.set(id, { point, baseSize: size, baseColor: color, latitude, longitude, height });
  };

  for (const fire of fires) {
    if (!fireHasCamera(fire)) continue;
    // A ring, not a dot: no id (never picked), no outline, wider than the dot it sits behind.
    points.add({
      position: Cesium.Cartesian3.fromDegrees(fire.longitude, fire.latitude),
      pixelSize: fireMarkerSize(fire.count) + 2 * FIRE_WITH_CAMERA_RING_EXTRA_PX,
      color: ringColor,
      outlineWidth: 0,
      scaleByDistance: scale,
    });
  }
  // Picture-only cameras first and cameras with live video after them, so the pink dots sit on top
  // of the mint ones where they overlap (the live ones are the ones worth finding).
  for (const live of [false, true]) {
    for (const camera of cameras) {
      if (cameraHasLiveVideo(camera) !== live) continue;
      add(
        `camera:${camera.id}`,
        camera.latitude,
        camera.longitude,
        live ? CAMERA_SIZE + LIVE_CAMERA_EXTRA_PX : CAMERA_SIZE,
        live ? liveCameraColor : cameraColor,
        CAMERA_FLY_HEIGHT_M,
      );
    }
  }
  for (const flood of floods) {
    add(
      `flood:${flood.id}`,
      flood.latitude,
      flood.longitude,
      floodMarkerSize(flood.alert),
      floodColor,
      FLOOD_FLY_HEIGHT_M,
    );
  }
  for (const fire of fires) {
    add(
      `fire:${fire.id}`,
      fire.latitude,
      fire.longitude,
      fireMarkerSize(fire.count),
      colorOf(fireMarkerColor(fire)),
      FIRE_FLY_HEIGHT_M,
    );
  }

  const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
  handler.setInputAction((click: { position: CesiumTypes.Cartesian2 }) => {
    // Look through everything under the click (place names, the person's own pins) for a
    // fire, flood or camera dot: a name drawn over a dot must not swallow the click. With a
    // wide window (a finger) several dots can fall inside it, so the one nearest the tap wins,
    // not whichever the picker lists first.
    const size = pointerIsCoarse() ? TOUCH_PICK_SIZE_PX : PICK_SIZE_PX;
    const picks = viewer.scene.drillPick(
      click.position,
      size > PICK_SIZE_PX ? 40 : 12,
      size,
      size,
    ) as {
      id?: unknown;
    }[];
    let best: { kind: "fire" | "flood" | "camera"; id: string; distance: number } | null = null;
    for (const picked of picks) {
      const id = picked?.id;
      if (typeof id !== "string") continue;
      const entry = entries.get(id);
      if (!entry) continue;
      const separator = id.indexOf(":");
      const kind = id.slice(0, separator);
      if (kind !== "fire" && kind !== "flood" && kind !== "camera") continue;
      const at = entry.point.computeScreenSpacePosition(viewer.scene);
      const distance = at ? Cesium.Cartesian2.distance(at, click.position) : Infinity;
      if (best === null || distance < best.distance) {
        best = { kind, id: id.slice(separator + 1), distance };
      }
    }
    if (best) onSelect({ kind: best.kind, id: best.id });
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

  let selectedKey: string | null = null;
  const restore = (key: string | null) => {
    const entry = key ? entries.get(key) : undefined;
    if (!entry) return;
    entry.point.pixelSize = entry.baseSize;
    entry.point.color = entry.baseColor;
    entry.point.outlineWidth = 1.5;
  };

  return {
    setSelected(selection) {
      restore(selectedKey);
      selectedKey = selection ? `${selection.kind}:${selection.id}` : null;
      const entry = selectedKey ? entries.get(selectedKey) : undefined;
      if (entry) {
        entry.point.pixelSize = entry.baseSize + 6;
        entry.point.color = selectedColor;
        entry.point.outlineWidth = 3;
      }
      viewer.scene.requestRender();
    },
    flyTo(selection) {
      const entry = entries.get(`${selection.kind}:${selection.id}`);
      if (!entry || viewer.isDestroyed()) return;
      if (viewer.camera.positionCartographic.height <= entry.height * 1.5) return;
      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(entry.longitude, entry.latitude, entry.height),
        duration: 1.2,
      });
    },
    destroy() {
      handler.destroy();
      if (!viewer.isDestroyed()) {
        viewer.scene.primitives.remove(points);
        viewer.scene.requestRender();
      }
    },
  };
}
