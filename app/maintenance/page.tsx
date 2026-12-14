// app/maintenance/page.tsx
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MaintenancePage } from "@/components/maintenance/MaintenancePage";
import { getMaintenanceSettings } from "@/lib/queries/maintenance";

// Always render fresh: the on/off state must never be baked into a static page
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getMaintenanceSettings();
  return {
    title: settings?.title || "Maintenance",
    description: settings?.description,
    robots: { index: false, follow: false },
  };
}

export default async function MaintenanceRoute() {
  const settings = await getMaintenanceSettings();
  // Maintenance is off (or WordPress is not reachable): nothing to show here
  if (!settings || !settings.enabled) redirect("/");

  return <MaintenancePage settings={settings} />;
}
