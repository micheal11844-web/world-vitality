// The desktop apps' "is there a newer version?" route (app/api/app-update/<target>/<arch>/<version>).
// The runner starts the site once per scenario (SCENARIO, with MOCK_APP_RELEASES set to match) and
// GitHub is answered by harness/mock-fetch.cjs; SERVER_LOG is where the mock logs what was asked.
//   normal         a draft, a non-app release and two app releases; 0.3.0 is the newest, with a manifest
//   evil           the manifest names addresses that are not plain files of this project's release
//   wrongversion   the manifest says a version other than its release's own
//   nomanifest     the newest release has no latest.json (an unsigned build)
//   none           GitHub lists no app release at all
//   down           GitHub cannot be asked
"use strict";
const fs = require("node:fs");
const { BASE } = require("../harness/browser.cjs");
const { checker } = require("../harness/check.cjs");

const SC = process.env.SCENARIO || "normal";
const SERVER_LOG = process.env.SERVER_LOG;
const { ok, finish } = checker(`app-update ${SC}`);
if (!SERVER_LOG)
  throw new Error("SERVER_LOG must name the site's output file (the runner sets it).");

const ask = async (path) => {
  const response = await globalThis.fetch(BASE + "/api/app-update/" + path, { redirect: "manual" });
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* 204 has no body */
  }
  return { status: response.status, json, text, headers: response.headers };
};
const githubRequests = () =>
  fs
    .readFileSync(SERVER_LOG, "utf8")
    .split("\n")
    .filter((l) => l.startsWith("MOCK github request: "));

(async () => {
  if (SC === "normal") {
    // The app's other question to the site (alerts with the window closed, Decision #042): an
    // anonymous caller is told "signed out" with HTTP 200 and nothing is stored, like the bell's.
    const alertsResponse = await globalThis.fetch(BASE + "/api/notifications/recent", {
      redirect: "manual",
    });
    const alertsBody = await alertsResponse.json().catch(() => null);
    ok(
      "the alerts route tells an anonymous caller 'signed out' with a plain 200",
      alertsResponse.status === 200 && alertsBody?.signedIn === false && !("items" in alertsBody),
      JSON.stringify(alertsBody),
    );
    ok(
      "the alerts route is never cached",
      (alertsResponse.headers.get("cache-control") || "").includes("no-store"),
      alertsResponse.headers.get("cache-control"),
    );

    const win = await ask("windows/x86_64/0.2.0");
    ok(
      "an older Windows app is offered 0.3.0",
      win.status === 200 && win.json?.version === "0.3.0",
      win.text,
    );
    ok(
      "the offer is the Windows installer in this project's release",
      win.json?.url ===
        "https://github.com/micheal11844-web/world-vitality/releases/download/native-v0.3.0/World-Vitality-Setup-0.3.0.exe",
      win.json?.url,
    );
    ok(
      "the offer carries its signature",
      win.json?.signature === "c2lnbmF0dXJlLXdpbmRvd3M=",
      win.text,
    );
    ok(
      "the offer says when it was published",
      win.json?.pub_date === "2026-12-05T10:00:00Z",
      win.text,
    );
    ok(
      "the answer may be remembered by the network for a few minutes",
      /s-maxage=300/.test(win.headers.get("cache-control") || ""),
      win.headers.get("cache-control"),
    );

    const arm = await ask("darwin/aarch64/0.2.0");
    ok(
      "an Apple-chip Mac gets the Apple-chip file",
      arm.status === 200 && /-arm64\.app\.tar\.gz$/.test(arm.json?.url || ""),
      arm.text,
    );
    const intel = await ask("darwin/x86_64/0.2.5");
    ok(
      "an Intel Mac gets the Intel file",
      intel.status === 200 && /-x64\.app\.tar\.gz$/.test(intel.json?.url || ""),
      intel.text,
    );

    const same = await ask("windows/x86_64/0.3.0");
    ok(
      "an app that is already on 0.3.0 is told there is nothing to do",
      same.status === 204 && same.text === "",
      same.status,
    );
    const newer = await ask("windows/x86_64/0.4.0");
    ok(
      "an app that is newer than the newest release is left alone",
      newer.status === 204,
      newer.status,
    );
    const tens = await ask("windows/x86_64/0.10.0");
    ok(
      "versions are compared as numbers (0.10.0 is newer than 0.3.0)",
      tens.status === 204,
      tens.status,
    );
    const linux = await ask("linux/x86_64/0.2.0");
    ok(
      "a computer with no file in the release (an entry with a foreign address) gets nothing",
      linux.status === 204,
      linux.status,
    );
    const badSig = await ask("windows/aarch64/0.2.0");
    ok(
      "an entry whose signature is not a signature is dropped",
      badSig.status === 204,
      badSig.status,
    );

    const junk = await ask("windows/x86_64/latest");
    ok("a version that is not x.y.z is refused", junk.status === 400, junk.status);
    const shout = await ask("WINDOWS/x86_64/0.2.0");
    ok(
      "a computer name that is not one the app sends is refused",
      shout.status === 400,
      shout.status,
    );
    const odd = await ask("windows/x86%3B64/0.2.0");
    ok("an odd chip name is refused", odd.status === 400, odd.status);

    ok(
      "GitHub's release list was asked about once for all of that (the answer is remembered)",
      githubRequests().filter((l) => /api\.github\.com/.test(l)).length === 1,
      githubRequests().join(" | "),
    );
    ok(
      "the manifest asked for is the newest non-draft app release's, not the draft's",
      githubRequests().some((l) => /native-v0\.3\.0\/latest\.json/.test(l)) &&
        !githubRequests().some((l) => /native-v0\.9\.0/.test(l)),
      githubRequests().join(" | "),
    );
  } else if (SC === "down") {
    const r = await ask("windows/x86_64/0.2.0");
    ok(
      "when GitHub cannot be asked the app is told to try later (502, not an update)",
      r.status === 502 && !r.json?.url,
      r.text,
    );
    ok(
      "that answer is not remembered by the network",
      /no-store/.test(r.headers.get("cache-control") || ""),
      r.headers.get("cache-control"),
    );
  } else {
    // evil | wrongversion | nomanifest | none: whatever is wrong, nothing is offered.
    for (const path of ["windows/x86_64/0.2.0", "darwin/aarch64/0.2.0", "darwin/x86_64/0.2.0"]) {
      const r = await ask(path);
      ok(`${SC}: ${path} is offered nothing`, r.status === 204 && !r.text, `${r.status} ${r.text}`);
    }
  }
  process.exit(finish());
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
