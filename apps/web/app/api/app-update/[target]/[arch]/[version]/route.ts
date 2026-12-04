import { NextResponse } from "next/server";
import { answerFor, isVersion, loadLatestApps } from "../../../../../../lib/app-update";
import { logApplication } from "../../../../../../lib/logger";

export const dynamic = "force-dynamic";
export const maxDuration = 20;

/**
 * "Is there a newer version of the desktop app?" — asked by the Windows and Mac apps themselves
 * (native/tauri), as `/api/app-update/windows/x86_64/0.2.0`. Public: it says only what is already on
 * the repository's public Releases page. See `lib/app-update.ts` for what it will and will not do.
 *
 * - 200 with `{ version, url, signature }`: a newer version for this computer.
 * - 204: nothing to offer (already newest, no file for this computer, or no signed release yet).
 * - 400: the address is not one the app would send.
 * - 502: GitHub could not be asked; the app just tries again later.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ target: string; arch: string; version: string }> },
) {
  const { target, arch, version } = await params;
  if (!/^[a-z]{3,10}$/.test(target) || !/^[a-z0-9_]{3,10}$/.test(arch) || !isVersion(version)) {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  const result = await loadLatestApps();
  if (result.status === "unavailable") {
    logApplication.warn("app_update_unavailable");
    return NextResponse.json(
      { error: "release information is unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
  const answer = result.status === "ok" ? answerFor(result.latest, target, arch, version) : null;
  if (!answer) {
    return new NextResponse(null, {
      status: 204,
      headers: { "Cache-Control": "public, max-age=0, s-maxage=300" },
    });
  }
  return NextResponse.json(answer, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=300" },
  });
}
