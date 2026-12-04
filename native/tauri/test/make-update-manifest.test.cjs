"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { buildManifest, updateFiles } = require("../scripts/make-update-manifest.cjs");

function folderWith(files) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "wv-manifest-"));
  for (const [name, content] of Object.entries(files))
    fs.writeFileSync(path.join(folder, name), content);
  return folder;
}
const NOW = new Date("2026-12-05T10:00:00.123Z");

test("every computer with a file and a signature is listed, with the release's own addresses", () => {
  const names = updateFiles("0.3.0");
  const folder = folderWith({
    [names["windows-x86_64"]]: "exe",
    [`${names["windows-x86_64"]}.sig`]: "  sig-windows\n",
    [names["darwin-aarch64"]]: "tgz",
    [`${names["darwin-aarch64"]}.sig`]: "sig-arm",
    [names["darwin-x86_64"]]: "tgz",
    [`${names["darwin-x86_64"]}.sig`]: "sig-intel",
  });
  const manifest = buildManifest({ folder, version: "0.3.0", now: NOW });
  assert.equal(manifest.version, "0.3.0");
  assert.equal(manifest.pub_date, "2026-12-05T10:00:00Z");
  assert.deepEqual(Object.keys(manifest.platforms).sort(), [
    "darwin-aarch64",
    "darwin-x86_64",
    "windows-x86_64",
  ]);
  assert.equal(
    manifest.platforms["windows-x86_64"].url,
    "https://github.com/micheal11844-web/world-vitality/releases/download/native-v0.3.0/World-Vitality-Setup-0.3.0.exe",
  );
  assert.equal(manifest.platforms["windows-x86_64"].signature, "sig-windows");
  assert.match(
    manifest.platforms["darwin-aarch64"].url,
    /native-v0\.3\.0\/World-Vitality-0\.3\.0-arm64\.app\.tar\.gz$/,
  );
  assert.match(manifest.platforms["darwin-x86_64"].url, /-x64\.app\.tar\.gz$/);
});

test("a computer whose signature is missing or empty is left out", () => {
  const names = updateFiles("0.3.0");
  const folder = folderWith({
    [names["windows-x86_64"]]: "exe",
    [names["darwin-aarch64"]]: "tgz",
    [`${names["darwin-aarch64"]}.sig`]: "\n",
    [names["darwin-x86_64"]]: "tgz",
    [`${names["darwin-x86_64"]}.sig`]: "sig-intel",
  });
  const manifest = buildManifest({ folder, version: "0.3.0", now: NOW });
  assert.deepEqual(Object.keys(manifest.platforms), ["darwin-x86_64"]);
});

test("an unsigned build (no signatures at all) gives no manifest", () => {
  const names = updateFiles("0.3.0");
  const folder = folderWith({
    [names["windows-x86_64"]]: "exe",
    "World-Vitality-0.3.0.apk": "apk",
  });
  assert.equal(buildManifest({ folder, version: "0.3.0", now: NOW }), null);
});

test("a version that is not x.y.z is refused", () => {
  const folder = folderWith({});
  assert.throws(() => buildManifest({ folder, version: "latest" }), /not a version/);
  assert.throws(() => buildManifest({ folder, version: "0.3.0-beta" }), /not a version/);
});
