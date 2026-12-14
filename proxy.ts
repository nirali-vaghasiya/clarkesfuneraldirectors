// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  BYPASS_COOKIE,
  MAINTENANCE_PATH,
  shouldShowMaintenance,
} from "@/lib/maintenance-access";
import { getMaintenanceSettings } from "@/lib/queries/maintenance";

const ONE_DAY = 60 * 60 * 24;

function passThrough() {
  return NextResponse.next();
}

export async function proxy(request: NextRequest) {
  const settings = await getMaintenanceSettings();
  if (!settings || !settings.enabled) return passThrough();

  // A secret link (?key) lets the team see the real site for one day
  const key = settings.direct_access_key;
  if (key && request.nextUrl.searchParams.has(key)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete(key);
    const response = NextResponse.redirect(url);
    response.cookies.set(BYPASS_COOKIE, "1", { path: "/", maxAge: ONE_DAY, httpOnly: true, sameSite: "lax" });
    return response;
  }

  const show = shouldShowMaintenance(settings, {
    pathname: request.nextUrl.pathname,
    ip: request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "",
    userAgent: request.headers.get("user-agent") ?? "",
    hasBypassCookie: request.cookies.has(BYPASS_COOKIE),
  });
  if (!show) return passThrough();

  // "Block search engines" in the plugin means a 503 answer
  const response = NextResponse.rewrite(new URL(MAINTENANCE_PATH, request.url), {
    status: settings.block_search_engines ? 503 : 200,
  });
  response.headers.set("Cache-Control", "no-store");
  if (settings.block_search_engines) response.headers.set("Retry-After", "3600");
  return response;
}

export const config = {
  // Skip Next.js files, the maintenance page itself and anything with a file extension
  matcher: ["/((?!_next/static|_next/image|api/revalidate|maintenance|.*\\..*).*)"],
};
