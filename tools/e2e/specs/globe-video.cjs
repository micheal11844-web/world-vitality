// Live video from a California traffic camera, in a real browser. The video host is answered from
// fixtures/hls (a few seconds of real H.264 video in an HLS playlist) by Playwright, or answered with an
// error or with something that is not a playlist (a browser applied no cross-origin check to answers
// served this way, so a stream the host forbids the page to read cannot be staged; it ends the same way
// as a missing one in the player: a fatal network error), and the checks follow what a person sees: nothing is loaded before
// "Watch live video" is pressed, the video plays and the badge changes, it stops on Stop, on closing the
// panel and when the tab is hidden, and when the video cannot be played the still picture and a plain
// message are what is left. A camera whose agency lists no video offers no button.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { launch, BASE, SHOTS, signedIn } = require("../harness/browser.cjs");
const { checker } = require("../harness/check.cjs");

const FIXTURES = path.join(__dirname, "..", "fixtures", "hls");
const HOST = "https://wzmedia.dot.ca.gov";
const GIF = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

const VARIANTS = [
  { name: "desktop", context: { viewport: { width: 1280, height: 800 } } },
  {
    name: "phone",
    context: {
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  },
];

async function runVariant(browser, variant, ok) {
  const check = (name, cond, extra) => ok(`${variant.name}: ${name}`, cond, extra);
  const ctx = await browser.newContext({ ...variant.context, locale: "en-US" });
  await ctx.addCookies(signedIn());

  // What the video host does: "ok" serves the stream, "missing" answers 404, "garbage" answers 200
  // with something that is not a playlist.
  let mode = "ok";
  const asked = [];
  await ctx.route(`${HOST}/**`, async (route) => {
    const url = new URL(route.request().url());
    asked.push(url.pathname);
    if (mode === "missing") return route.fulfill({ status: 404, body: "not found" });
    if (mode === "garbage")
      return route.fulfill({
        status: 200,
        headers: { "content-type": "text/plain", "access-control-allow-origin": "*" },
        body: "this is not a playlist",
      });
    const file = path.join(FIXTURES, path.basename(url.pathname));
    if (!fs.existsSync(file)) {
      // The playlist the page names is `.../playlist.m3u8`; its pieces sit next to it.
      return route.fulfill({ status: 404, body: "not found" });
    }
    const headers = {
      "content-type": file.endsWith(".m3u8") ? "application/vnd.apple.mpegurl" : "video/mp2t",
      "access-control-allow-origin": "*",
    };
    return route.fulfill({ status: 200, headers, body: fs.readFileSync(file) });
  });
  await ctx.route("https://cwwp2.dot.ca.gov/**", (route) =>
    route.fulfill({ status: 200, contentType: "image/gif", body: GIF }),
  );

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text().slice(0, 240));
  });
  const byId = (id) => page.locator(`[data-testid="${id}"]`);
  const panel = byId("globe-panel");
  const video = panel.locator("video");
  const watchBtn = panel.getByRole("button", { name: "Watch live video" });
  const stopBtn = panel.getByRole("button", { name: "Stop live video" });
  const stillBadgeLive = panel.getByText("Still picture (live video available)");
  const liveBadge = panel.getByText("Live video", { exact: true });
  const failedNote = panel.getByText(/Live video could not be played for this camera right now/);
  const stoppedNote = panel.getByText(/Live video stopped to save data/);
  const canDecode = async () =>
    page.evaluate(
      () =>
        typeof window.MediaSource !== "undefined" &&
        window.MediaSource.isTypeSupported('video/mp4; codecs="avc1.42E01E"'),
    );

  // Opens a camera from the events list: the first heat detection with a camera near it, then the
  // camera in its list whose name matches.
  const openCamera = async (name) => {
    const card = byId("globe-full-info-card");
    if (!(await card.isVisible().catch(() => false))) await byId("globe-full-info").click();
    const list = byId("globe-event-list");
    await list.waitFor();
    if ((await list.getAttribute("open")) === null) await list.locator("summary").click();
    await list.locator('[data-testid="globe-list-fire"][data-has-camera="true"]').first().click();
    await panel.waitFor({ timeout: 10000 });
    await panel.getByRole("button", { name }).first().click();
    await panel.getByRole("button", { name: /Reload picture/ }).waitFor({ timeout: 10000 });
  };
  const closePanel = async () => {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  };

  await page.goto(BASE + "/globe", { waitUntil: "commit" });
  await byId("globe-root").waitFor({ timeout: 60000 });
  await page.waitForSelector('[data-testid="globe-root"][data-immersive="true"]', {
    timeout: 150000,
  });
  await page.waitForTimeout(1000);

  // ---- the legend tells cameras with live video from picture-only ones by colour ----
  const infoCard = byId("globe-full-info-card");
  if (!(await infoCard.isVisible().catch(() => false))) await byId("globe-full-info").click();
  const liveLegend = byId("globe-legend-live-camera");
  await liveLegend.waitFor({ timeout: 10000 });
  const liveSwatch = await liveLegend.evaluate((el) => {
    const dot = el.querySelector("[aria-hidden=true]");
    const s = dot ? getComputedStyle(dot) : null;
    return s ? { background: s.backgroundColor, width: s.width } : null;
  });
  check(
    "the legend has a pink, slightly larger entry for a public camera with live video",
    liveSwatch !== null &&
      liveSwatch.background === "rgb(220, 79, 160)" &&
      liveSwatch.width === "13px",
    JSON.stringify(liveSwatch),
  );
  const legendColors = await infoCard
    .locator("span[aria-hidden=true]")
    .evaluateAll((dots) => dots.map((d) => getComputedStyle(d).backgroundColor));
  check(
    "and still the mint entry for a picture-only camera",
    legendColors.includes("rgb(77, 255, 201)"),
    JSON.stringify(legendColors),
  );
  check(
    "the legend entry says 'live video'",
    /live video/i.test((await liveLegend.innerText()).trim()),
    (await liveLegend.innerText()).trim(),
  );

  // ---- a camera with live video ----
  await openCamera(/Sunset Blvd/);
  check("its panel offers 'Watch live video'", await watchBtn.isVisible());
  check(
    "the picture's badge says live video is available",
    await stillBadgeLive.isVisible(),
    (await panel.innerText()).slice(0, 200).replace(/\n/g, " | "),
  );
  check(
    "the note says live video can use a lot of data and stops by itself",
    await panel
      .getByText(/can use a lot of data, so it stops by itself after 5 minutes/)
      .isVisible(),
  );
  check("no video player on the page yet", (await video.count()) === 0);
  check(
    "nothing was requested from the video host before the person asked",
    asked.length === 0,
    asked.join(", "),
  );

  // ---- watching it ----
  const decodes = await canDecode();
  await watchBtn.click();
  await video.waitFor({ timeout: 10000 });
  check("pressing it puts a video player in the panel", (await video.count()) === 1);
  check("the button now says 'Stop live video'", await stopBtn.isVisible());
  const attrs = await video.evaluate((v) => ({
    muted: v.muted,
    inline: v.hasAttribute("playsinline"),
    label: v.getAttribute("aria-label"),
  }));
  check(
    "the video is muted, inline and named for the camera",
    attrs.muted && attrs.inline && /Sunset Blvd/.test(attrs.label ?? ""),
    JSON.stringify(attrs),
  );
  if (decodes) {
    await page.waitForFunction(
      () => {
        const v = document.querySelector('[data-testid="globe-panel"] video');
        return v && v.readyState >= 2 && v.currentTime > 0 && !v.paused;
      },
      null,
      { timeout: 30000 },
    );
    check("the video plays (the picture moves forward)", true);
    check("the badge says 'Live video'", await liveBadge.isVisible());
  } else {
    console.log(
      `  note (${variant.name}): this browser cannot decode H.264, so playing was not checked`,
    );
  }
  check(
    "the player read the playlist and a piece of video from the agency's host",
    asked.some((p) => p.endsWith("/playlist.m3u8")) &&
      asked.some((p) => /segment\d+\.mpegts$/.test(p)),
    asked.join(", "),
  );
  await page.screenshot({ path: `${SHOTS}/globe-video-${variant.name}-1-playing.png` });

  // ---- Stop ----
  await stopBtn.click();
  check("Stop removes the video player", (await video.count()) === 0);
  check("and the button offers to watch again", await watchBtn.isVisible());
  check("the still picture's badge is back", await stillBadgeLive.isVisible());
  const afterStop = asked.length;
  await page.waitForTimeout(2500);
  check(
    "after Stop nothing more is read from the video host",
    asked.length === afterStop,
    `${afterStop} -> ${asked.length}`,
  );

  // ---- closing the panel stops it ----
  await watchBtn.click();
  await video.waitFor({ timeout: 10000 });
  await page.waitForTimeout(800);
  await closePanel();
  check(
    "closing the panel removes the video player",
    (await panel.count()) === 0 || (await video.count()) === 0,
  );
  const afterClose = asked.length;
  await page.waitForTimeout(2500);
  check(
    "after closing the panel nothing more is read from the video host",
    asked.length === afterClose,
    `${afterClose} -> ${asked.length}`,
  );

  // ---- a hidden tab stops it ----
  await openCamera(/Sunset Blvd/);
  await watchBtn.click();
  await video.waitFor({ timeout: 10000 });
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new window.Event("visibilitychange"));
  });
  await stoppedNote.waitFor({ timeout: 5000 });
  check("a hidden tab stops the video and says why", (await video.count()) === 0);
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
  });

  // ---- the video cannot be played: the still picture and a plain message are left ----
  for (const failing of ["missing", "garbage"]) {
    mode = failing;
    await watchBtn.click();
    await failedNote.waitFor({ timeout: 30000 });
    check(
      `when the host ${failing === "missing" ? "has no such stream" : "answers with something that is not a playlist"}, the page says so`,
      await failedNote.isVisible(),
    );
    check(`(${failing}) the video player is gone`, (await video.count()) === 0);
    check(`(${failing}) the still picture is shown`, (await panel.locator("img").count()) >= 1);
    check(`(${failing}) the person can try again`, await watchBtn.isVisible());
  }
  mode = "ok";
  await closePanel();

  // ---- a camera without live video ----
  await openCamera(/Vermont/);
  check(
    "a camera with no video address has no 'Watch live video' button",
    (await watchBtn.count()) === 0,
  );
  check(
    "and its badge still says 'Still picture, not live video'",
    await panel.getByText("Still picture, not live video").isVisible(),
  );
  await closePanel();

  const cspErrors = errors.filter((e) => /Content Security Policy|Refused to/i.test(e));
  check(
    "no CSP violations (the page may play and read the video host, and nothing else)",
    cspErrors.length === 0,
    cspErrors.join(" | "),
  );
  check("no page errors", !errors.some((e) => e.startsWith("pageerror")), errors.join(" | "));
  await ctx.close();
}

(async () => {
  const { ok, finish } = checker("globe-video");
  const only = process.env.GLOBE_VARIANT;
  const browser = await launch({ webgl: true });
  for (const variant of VARIANTS) {
    if (only && variant.name !== only) continue;
    await runVariant(browser, variant, ok);
  }
  await browser.close();
  process.exit(finish());
})().catch((e) => {
  console.error(e);
  process.exit(2);
});
