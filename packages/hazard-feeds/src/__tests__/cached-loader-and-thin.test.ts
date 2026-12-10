import { test } from "node:test";
import assert from "node:assert/strict";
import { cachedLoader } from "../cached-loader.js";
import { thinCameras } from "../geo.js";
import type { PublicCamera } from "../types.js";

test("cachedLoader: reuses a good answer until it expires", async () => {
  let clock = 0;
  let calls = 0;
  const get = cachedLoader(async () => ++calls, 1000, { now: () => clock });
  assert.equal(await get(), 1);
  clock = 999;
  assert.equal(await get(), 1);
  clock = 1000;
  assert.equal(await get(), 2);
});

test("cachedLoader: callers during a load share it", async () => {
  let calls = 0;
  let release: () => void = () => undefined;
  const gate = new Promise<void>((resolve) => (release = resolve));
  const get = cachedLoader(async () => {
    calls += 1;
    await gate;
    return "ok";
  }, 1000);
  const both = Promise.all([get(), get(), get()]);
  release();
  assert.deepEqual(await both, ["ok", "ok", "ok"]);
  assert.equal(calls, 1);
});

test("cachedLoader: a failure is not cached, and a stale answer beats an error", async () => {
  let clock = 0;
  let mode: "ok" | "fail" = "fail";
  const stale: unknown[] = [];
  const get = cachedLoader(
    async () => {
      if (mode === "fail") throw new Error("down");
      return "fresh";
    },
    1000,
    { now: () => clock, onStale: (err) => stale.push(err) },
  );
  await assert.rejects(get(), /down/);
  mode = "ok";
  assert.equal(await get(), "fresh");
  clock = 5000;
  mode = "fail";
  assert.equal(await get(), "fresh");
  assert.equal(stale.length, 1);
});

test("cachedLoader: a stale answer is only served while it is younger than maxStaleAgeMs", async () => {
  let clock = 0;
  let mode: "ok" | "fail" = "ok";
  const stale: unknown[] = [];
  const get = cachedLoader(
    async () => {
      if (mode === "fail") throw new Error("down");
      return "good";
    },
    1000,
    { now: () => clock, onStale: (err) => stale.push(err), maxStaleAgeMs: 30 * 60 * 1000 },
  );
  assert.equal(await get(), "good");
  mode = "fail";
  clock = 29 * 60 * 1000;
  assert.equal(await get(), "good", "29 minutes old: still better than nothing");
  assert.equal(stale.length, 1);
  clock = 31 * 60 * 1000;
  await assert.rejects(
    get(),
    /down/,
    "31 minutes old: the page should say the layer is unavailable",
  );
  assert.equal(stale.length, 1, "no stale answer was served the second time");
});

test("cachedLoader: with a retry delay a failed load is tried once more, after the pause", async () => {
  let calls = 0;
  const pauses: number[] = [];
  const get = cachedLoader(
    async () => {
      calls += 1;
      if (calls === 1) throw new Error("connection reset");
      return "second try";
    },
    1000,
    { retryDelayMs: 400, sleep: async (ms) => void pauses.push(ms) },
  );
  assert.equal(await get(), "second try");
  assert.equal(calls, 2);
  assert.deepEqual(pauses, [400]);
});

test("cachedLoader: the retry happens once, not forever, and a first-time success is never repeated", async () => {
  let calls = 0;
  const failing = cachedLoader(
    async () => {
      calls += 1;
      throw new Error("still down");
    },
    1000,
    { retryDelayMs: 10, sleep: async () => undefined },
  );
  await assert.rejects(failing(), /still down/);
  assert.equal(calls, 2);

  let okCalls = 0;
  const fine = cachedLoader(async () => ++okCalls, 1000, {
    retryDelayMs: 10,
    sleep: async () => undefined,
  });
  assert.equal(await fine(), 1);
  assert.equal(okCalls, 1);
});

test("cachedLoader: without a retry delay nothing changes (one attempt)", async () => {
  let calls = 0;
  const get = cachedLoader(async () => {
    calls += 1;
    throw new Error("down");
  }, 1000);
  await assert.rejects(get(), /down/);
  assert.equal(calls, 1);
});

const cam = (
  id: string,
  providerId: PublicCamera["providerId"],
  lat: number,
  lon: number,
): PublicCamera => ({
  id,
  providerId,
  name: id,
  latitude: lat,
  longitude: lon,
  imageUrl: "https://cwwp2.dot.ca.gov/x.jpg",
  refreshMinutes: null,
});

test("thinCameras: one per cell, per-provider cap spread evenly, nothing altered", () => {
  const cluster = [cam("a", "tfl", 51.5101, -0.12), cam("b", "tfl", 51.5102, -0.121)];
  assert.equal(thinCameras(cluster).length, 1);

  const many: PublicCamera[] = [];
  for (let i = 0; i < 200; i += 1) many.push(cam(`c${i}`, "caltrans", 30 + i * 0.1, -120));
  const thinned = thinCameras(many, { maxPerProvider: 50 });
  assert.equal(thinned.length, 50);
  // Spread over the whole list, not just its start.
  assert.ok(thinned.some((c) => Number(c.id.slice(1)) >= 150));
  assert.ok(thinned.every((c) => many.includes(c)));
  assert.equal(thinCameras([]).length, 0);
});

const video = (c: PublicCamera): PublicCamera => ({
  ...c,
  liveVideoUrl: "https://wzmedia.dot.ca.gov/D7/x.stream/playlist.m3u8",
});

test("thinCameras: where a cell holds a camera with live video and one without, the one with video is kept", () => {
  const plain = cam("plain", "caltrans", 34.0101, -118.21);
  const live = video(cam("live", "caltrans", 34.0102, -118.211));
  assert.deepEqual(
    thinCameras([plain, live]).map((c) => c.id),
    ["live"],
  );
  assert.deepEqual(
    thinCameras([live, plain]).map((c) => c.id),
    ["live"],
  );
});

test("thinCameras: over the per-provider limit, cameras with live video are kept first", () => {
  const many: PublicCamera[] = [];
  for (let i = 0; i < 200; i += 1) {
    const camera = cam(`c${i}`, "caltrans", 30 + i * 0.1, -120);
    // Ten with video, scattered over the list (every 20th, none of them at a spread position by luck).
    many.push(i % 20 === 7 ? video(camera) : camera);
  }
  const thinned = thinCameras(many, { maxPerProvider: 50 });
  assert.equal(thinned.length, 50);
  assert.equal(new Set(thinned.map((c) => c.id)).size, 50, "no camera is listed twice");
  const live = thinned.filter((c) => c.liveVideoUrl !== undefined);
  assert.equal(live.length, 10, "every camera with live video is kept");
  assert.ok(
    thinned.every((c) => many.includes(c)),
    "nothing is altered",
  );

  // More cameras with video than the limit: the limit still holds, spread over them.
  const allLive = many.map((c) => (c.liveVideoUrl === undefined ? video(c) : c));
  const capped = thinCameras(allLive, { maxPerProvider: 20 });
  assert.equal(capped.length, 20);
  assert.ok(capped.every((c) => c.liveVideoUrl !== undefined));
});
