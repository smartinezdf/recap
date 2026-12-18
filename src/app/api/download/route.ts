import { NextResponse } from "next/server";

// Never let the fallback download proxy fetch arbitrary internet/intranet URLs.
// For R2 custom domains, set RECAP_DOWNLOAD_ALLOWED_HOSTS to comma-separated hosts.
function isAllowedVideoUrl(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);
    const allowedCustomHosts = (process.env.RECAP_DOWNLOAD_ALLOWED_HOSTS ?? "")
      .split(",")
      .map((host) => host.trim().toLowerCase())
      .filter(Boolean);

    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      (url.port === "" || url.port === "443") &&
      (url.hostname.endsWith(".r2.dev") ||
        allowedCustomHosts.includes(url.hostname.toLowerCase()))
    );
  } catch {
    return false;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");
  const requestedName = searchParams.get("name") || "recap.mp4";
  const name = requestedName.replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 150) || "recap.mp4";

  if (!url || !isAllowedVideoUrl(url)) {
    return NextResponse.json(
      { error: "Missing or unapproved video URL" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(url, { redirect: "manual", cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch video", status: res.status },
        { status: 502 }
      );
    }

    return new NextResponse(res.body, {
      headers: {
        "Content-Type":
          res.headers.get("content-type") || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Video download temporarily unavailable" },
      { status: 502 }
    );
  }
}
