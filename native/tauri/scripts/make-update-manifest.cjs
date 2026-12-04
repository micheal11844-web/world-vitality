#!/usr/bin/env node
// Writes `latest.json`, the list the desktop apps' update route reads (apps/web/lib/app-update.ts),
// from the signed update files the build left in a folder.
//
//   node make-update-manifest.cjs <folder> <version> [owner/repo]
//
// Looks in <folder> for these files (named by the "Native apps" workflow) and their `.sig` files:
//   World-Vitality-Setup-<version>.exe           Windows
//   World-Vitality-<version>-arm64.app.tar.gz    Mac, Apple chip
//   World-Vitality-<version>-x64.app.tar.gz      Mac, Intel chip
// A computer whose file or signature is missing is left out. With none at all (an unsigned build)
// nothing is written and the script says so: such a release simply offers no update.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_REPO = "micheal11844-web/world-vitality";

/** The files a version may ship, keyed by the computer name the updater uses. */
function updateFiles(version) {
  return {
    "windows-x86_64": `World-Vitality-Setup-${version}.exe`,
    "darwin-aarch64": `World-Vitality-${version}-arm64.app.tar.gz`,
    "darwin-x86_64": `World-Vitality-${version}-x64.app.tar.gz`,
  };
}

/** The manifest object for what is in `folder`, or `null` when no computer has a signed file. */
function buildManifest({ folder, version, repo = DEFAULT_REPO, now = new Date() }) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`"${version}" is not a version like 0.3.0`);
  const platforms = {};
  for (const [key, name] of Object.entries(updateFiles(version))) {
    const file = path.join(folder, name);
    const signatureFile = `${file}.sig`;
    if (!fs.existsSync(file) || !fs.existsSync(signatureFile)) continue;
    const signature = fs.readFileSync(signatureFile, "utf8").trim();
    if (!signature) continue;
    platforms[key] = {
      signature,
      url: `https://github.com/${repo}/releases/download/native-v${version}/${name}`,
    };
  }
  if (Object.keys(platforms).length === 0) return null;
  return { version, pub_date: now.toISOString().replace(/\.\d{3}Z$/, "Z"), platforms };
}

module.exports = { buildManifest, updateFiles };

if (require.main === module) {
  const [folder, version, repo] = process.argv.slice(2);
  if (!folder || !version) {
    console.error("Usage: node make-update-manifest.cjs <folder> <version> [owner/repo]");
    process.exit(2);
  }
  const manifest = buildManifest({ folder, version, repo });
  if (!manifest) {
    console.log("No signed update files found, so no latest.json: this release offers no update.");
  } else {
    fs.writeFileSync(path.join(folder, "latest.json"), JSON.stringify(manifest, null, 2) + "\n");
    console.log(`latest.json written for: ${Object.keys(manifest.platforms).join(", ")}`);
  }
}
