import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type SiteKey = "safari" | "discover";

const HOST_TO_SITE: Record<string, SiteKey> = {
  "trips.safarihurghada.net": "safari",
  "safarihurghada.net": "safari",
  "safari.localhost": "safari",
  "trips.discover-hurghada.com": "discover",
  "discover-hurghada.com": "discover",
  "discover.localhost": "discover",
};

function resolveSite(request: NextRequest): SiteKey {
  const rawHost =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    "";
  const hostname = rawHost
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase()
    .replace(/^www\./, "");

  if (hostname in HOST_TO_SITE) {
    return HOST_TO_SITE[hostname];
  }

  return process.env.DEFAULT_SITE === "discover" ? "discover" : "safari";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Prevent direct access to internal site prefixes so search engines never index them
  if (
    pathname === "/safari" ||
    pathname.startsWith("/safari/") ||
    pathname === "/discover" ||
    pathname.startsWith("/discover/")
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const site = resolveSite(request);
  const url = request.nextUrl.clone();

  if (pathname === "/favicon.ico") {
    url.pathname = `/${site}-assets/favicon.ico`;
    return NextResponse.rewrite(url);
  }

  url.pathname = pathname === "/" ? `/${site}` : `/${site}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - Next.js internal static/image assets
     * - Namespaced public asset directories
     */
    "/((?!_next/static|_next/image|safari-assets/|discover-assets/).*)",
  ],
};
