/**
 * What the Windows and Mac desktop apps ask when they look for a newer version of themselves
 * (native/tauri, docs/runbooks/native-apps.md).
 *
 * The app asks this site, not GitHub, because GitHub's own "latest release" address skips
 * pre-releases (every 0.x app release is one). The site looks at the repository's releases, picks the
 * newest `native-v<version>` one that is not a draft, and reads the `latest.json` the "Native apps"
 * workflow put in it (native/tauri/scripts/make-update-manifest.cjs).
 *
 * What this module will and will not do:
 * - It only ever points the app at files in this project's own GitHub releases. A manifest that
 *   names any other address is refused, so a mistake in a release cannot send an app elsewhere.
 * - It does not sign anything. The app checks a signature on whatever it downloads against a key built
 *   into the app, so even a wrong address here cannot get a file installed.
 * - It is public and holds no secrets: it only repeats what is already public on GitHub.
 */

/** The repository whose releases carry the apps. Also named in sites/download/public/releases.js. */
export const APP_RELEASES_REPO = "micheal11844-web/world-vitality";

const DOWNLOAD_PREFIX = `https://github.com/${APP_RELEASES_REPO}/releases/download/`;
const RELEASES_API = `https://api.github.com/repos/${APP_RELEASES_REPO}/releases?per_page=30`;
const TAG = /^native-v(\d+\.\d+\.\d+)$/;
const VERSION = /^\d+\.\d+\.\d+$/;
/** `windows-x86_64`, `darwin-aarch64`, ... as the updater names a computer. */
const PLATFORM_KEY = /^(windows|darwin|linux)-(x86_64|aarch64|i686|armv7)$/;
/** GitHub's list of 30 releases with all their files is a few hundred kilobytes; this is a safety stop. */
const MAX_ANSWER_BYTES = 2 * 1024 * 1024;
const MAX_SIGNATURE_CHARS = 4000;
const CACHE_MS = 10 * 60 * 1000;
/** After GitHub could not be asked, wait this long before asking again. */
const RETRY_AFTER_FAILURE_MS = 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

export interface PlatformUpdate {
  url: string;
  signature: string;
}

export interface LatestApps {
  version: string;
  pubDate?: string;
  platforms: Record<string, PlatformUpdate>;
}

/** What the updater needs when there is a newer version (the "dynamic server" shape). */
export interface UpdateAnswer {
  version: string;
  url: string;
  signature: string;
  pub_date?: string;
}

export function isVersion(value: string): boolean {
  return VERSION.test(value);
}

/** Negative, zero or positive, like a sort comparator, for two `x.y.z` versions. */
export function compareVersions(a: string, b: string): number {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const difference = (left[i] ?? 0) - (right[i] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

/** The newest `native-v<version>` release that is not a draft, from GitHub's releases list. */
export function newestAppVersion(releases: unknown): string | null {
  if (!Array.isArray(releases)) return null;
  let newest: string | null = null;
  for (const release of releases) {
    if (!release || typeof release !== "object") continue;
    const { tag_name: tag, draft } = release as { tag_name?: unknown; draft?: unknown };
    if (draft === true || typeof tag !== "string") continue;
    const match = TAG.exec(tag);
    if (!match) continue;
    if (newest === null || compareVersions(match[1], newest) > 0) newest = match[1];
  }
  return newest;
}

/**
 * Whether an address is one plain file of this project's release for `version` on GitHub.
 * Checked on the parsed address, not by looking at how the text starts: `.../native-v0.3.0/../../x`
 * starts right but leads somewhere else once the `..` is resolved.
 */
export function isReleaseFileUrl(url: unknown, version: string): url is string {
  if (typeof url !== "string") return false;
  const prefix = `${DOWNLOAD_PREFIX}native-v${version}/`;
  if (!url.startsWith(prefix)) return false;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.href !== url || parsed.search !== "" || parsed.hash !== "") return false;
  const file = url.slice(prefix.length);
  return /^[A-Za-z0-9._-]+$/.test(file) && !/^\.+$/.test(file);
}

/**
 * Reads a `latest.json` and keeps only what can be trusted: the version must be the release's own,
 * every address must be a file of that release, and every signature must look like one.
 * Anything else is dropped; a manifest with nothing usable left is `null`.
 */
export function readManifest(raw: unknown, version: string): LatestApps | null {
  if (!raw || typeof raw !== "object") return null;
  const manifest = raw as { version?: unknown; pub_date?: unknown; platforms?: unknown };
  if (manifest.version !== version) return null;
  if (!manifest.platforms || typeof manifest.platforms !== "object") return null;
  const platforms: Record<string, PlatformUpdate> = {};
  for (const [key, entry] of Object.entries(manifest.platforms)) {
    if (!PLATFORM_KEY.test(key) || !entry || typeof entry !== "object") continue;
    const { url, signature } = entry as { url?: unknown; signature?: unknown };
    if (!isReleaseFileUrl(url, version)) continue;
    if (
      typeof signature !== "string" ||
      signature.length === 0 ||
      signature.length > MAX_SIGNATURE_CHARS ||
      !/^[A-Za-z0-9+/=\s]+$/.test(signature)
    ) {
      continue;
    }
    platforms[key] = { url, signature: signature.trim() };
  }
  if (Object.keys(platforms).length === 0) return null;
  const pubDate = typeof manifest.pub_date === "string" ? manifest.pub_date : undefined;
  return { version, pubDate, platforms };
}

/**
 * The answer for one computer: the update if the newest version is newer than the app's own and has a
 * file for that computer, otherwise `null` (the app is told "nothing to do").
 */
export function answerFor(
  latest: LatestApps,
  target: string,
  arch: string,
  currentVersion: string,
): UpdateAnswer | null {
  if (!isVersion(currentVersion)) return null;
  if (compareVersions(latest.version, currentVersion) <= 0) return null;
  const entry = latest.platforms[`${target}-${arch}`];
  if (!entry) return null;
  return {
    version: latest.version,
    url: entry.url,
    signature: entry.signature,
    ...(latest.pubDate ? { pub_date: latest.pubDate } : {}),
  };
}

export type LatestResult =
  | { status: "ok"; latest: LatestApps }
  /** GitHub answered, and there is no usable app release (yet). */
  | { status: "none" }
  /** GitHub could not be asked or gave an answer that makes no sense. */
  | { status: "unavailable" };

async function getJson(url: string, accept: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: accept, "User-Agent": "world-vitality-app-update" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`${new URL(url).hostname} answered ${response.status}`);
  const declared = Number(response.headers.get("content-length") ?? 0);
  if (declared > MAX_ANSWER_BYTES) throw new Error("answer too large");
  const text = await response.text();
  if (text.length > MAX_ANSWER_BYTES) throw new Error("answer too large");
  return JSON.parse(text) as unknown;
}

/** `until` is when the remembered answer stops being used. */
let remembered: { until: number; result: LatestResult } | null = null;

/** Forgets what was looked up (tests, and nothing else). */
export function forgetLatestApps(): void {
  remembered = null;
}

/**
 * Looks at GitHub for the newest app release, remembering the answer for ten minutes in this server
 * process so a flood of apps asking cannot use up GitHub's allowance for unsigned requests. If GitHub
 * cannot be asked, the last good answer is used for as long as there is one.
 */
export async function loadLatestApps(now: number = Date.now()): Promise<LatestResult> {
  if (remembered && now < remembered.until) return remembered.result;
  try {
    const releases = await getJson(RELEASES_API, "application/vnd.github+json");
    const version = newestAppVersion(releases);
    let result: LatestResult = { status: "none" };
    if (version) {
      const manifestUrl = `${DOWNLOAD_PREFIX}native-v${version}/latest.json`;
      let manifest: unknown = null;
      try {
        manifest = await getJson(manifestUrl, "application/json");
      } catch (error) {
        // A release without a manifest is an unsigned build: nothing to offer, not a failure.
        if (!(error instanceof Error) || !/answered 404/.test(error.message)) throw error;
      }
      const latest = readManifest(manifest, version);
      if (latest) result = { status: "ok", latest };
    }
    remembered = { until: now + CACHE_MS, result };
    return result;
  } catch {
    // Keep using the last good answer, and try GitHub again in a minute.
    const result: LatestResult =
      remembered && remembered.result.status === "ok"
        ? remembered.result
        : { status: "unavailable" };
    remembered = { until: now + RETRY_AFTER_FAILURE_MS, result };
    return result;
  }
}
