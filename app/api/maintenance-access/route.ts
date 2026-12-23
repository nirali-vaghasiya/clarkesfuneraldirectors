// app/api/maintenance-access/route.ts
// Lets the team see the real site while maintenance mode is on.
//   ?key=<direct access key from the Maintenance plugin>  -> open the real site in this browser
//   ?exit=1                                               -> back to what visitors see
import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getMaintenanceSettings } from "@/lib/queries/maintenance";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const draft = await draftMode();

  if (params.has("exit")) {
    draft.disable();
    return NextResponse.redirect(new URL("/", request.url));
  }

  const key = (await getMaintenanceSettings())?.direct_access_key;
  if (!key || params.get("key") !== key) return NextResponse.json({ error: "Wrong key." }, { status: 401 });

  draft.enable();
  return NextResponse.redirect(new URL("/", request.url));
}
