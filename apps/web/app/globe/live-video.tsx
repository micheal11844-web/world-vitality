"use client";

import { useEffect, useRef } from "react";

/**
 * Plays an agency's live camera video (an HLS playlist) inside the camera panel.
 *
 * What it does and does not do:
 * - It is only mounted after the person presses "Watch live video", so nothing is loaded from
 *   the video host (and the player library is not even downloaded) before then.
 * - The video goes straight from the agency to this device. Nothing passes through, or is kept
 *   by, World Vitality.
 * - It stops by itself: after `LIVE_VIDEO_MAX_MS` (video can use a lot of mobile data and the
 *   agency's servers are shared), when the tab is hidden, when the person stops it, and when the
 *   panel closes or another camera opens (the component unmounts).
 * - It never shows a broken player: if the video does not start in `LIVE_VIDEO_START_TIMEOUT_MS`,
 *   or the player hits an error it cannot recover from, it reports `failed` and the panel goes
 *   back to the still picture with a plain message.
 * - The address is a prop the panel has already checked against the provider's pinned video host;
 *   it is the only address this component loads from.
 */

/** How long live video plays before it stops by itself. */
export const LIVE_VIDEO_MAX_MS = 5 * 60_000;
/** How long the player waits for the first picture before giving up. */
export const LIVE_VIDEO_START_TIMEOUT_MS = 20_000;

export type LiveVideoStatus = "playing" | "failed" | "ended";

interface Props {
  /** An `https` HLS playlist address on the provider's pinned video host. */
  url: string;
  /** The accessible name of the video (it has no sound and no captions: a camera view). */
  label: string;
  /** Called when the video starts, cannot be played, or stops by itself. Not called on unmount. */
  onStatus: (status: LiveVideoStatus) => void;
}

export function LivePlayer({ url, label, onStatus }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // The latest callback, without making the player restart when the parent re-renders.
  const onStatusRef = useRef(onStatus);
  useEffect(() => {
    onStatusRef.current = onStatus;
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let finished = false;
    let hls: { destroy(): void } | null = null;

    const release = () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(maxTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", onError);
      hls?.destroy();
      hls = null;
      video.pause();
      // Detach the stream so the browser stops reading it.
      video.removeAttribute("src");
      video.load();
    };
    const finish = (status: LiveVideoStatus) => {
      if (finished) return;
      finished = true;
      release();
      onStatusRef.current(status);
    };
    function onPlaying() {
      if (finished) return;
      window.clearTimeout(startTimer);
      onStatusRef.current("playing");
    }
    function onError() {
      finish("failed");
    }
    function onVisibility() {
      if (document.visibilityState === "hidden") finish("ended");
    }
    const startTimer = window.setTimeout(() => finish("failed"), LIVE_VIDEO_START_TIMEOUT_MS);
    const maxTimer = window.setTimeout(() => finish("ended"), LIVE_VIDEO_MAX_MS);
    document.addEventListener("visibilitychange", onVisibility);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("error", onError);

    void import("hls.js")
      .then(({ default: Hls }) => {
        if (finished) return;
        if (Hls.isSupported()) {
          const player = new Hls({
            // A camera view, not a film: keep little in memory and stay near the live edge.
            maxBufferLength: 10,
            maxMaxBufferLength: 20,
            backBufferLength: 5,
            liveSyncDurationCount: 3,
            lowLatencyMode: false,
          });
          hls = player;
          player.on(Hls.Events.ERROR, (_event, data) => {
            if (data.fatal) finish("failed");
          });
          player.on(Hls.Events.MANIFEST_PARSED, () => {
            void video.play().catch(() => {
              /* the controls are visible; the person can press play */
            });
          });
          player.loadSource(url);
          player.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          // Browsers that play HLS themselves and have no media-source support (older iPhones).
          video.src = url;
          void video.play().catch(() => {
            /* the controls are visible; the person can press play */
          });
        } else {
          finish("failed");
        }
      })
      .catch(() => finish("failed"));

    return () => {
      if (finished) return;
      finished = true;
      release();
    };
  }, [url]);

  return (
    <video
      ref={videoRef}
      aria-label={label}
      muted
      playsInline
      autoPlay
      controls
      style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
    />
  );
}
