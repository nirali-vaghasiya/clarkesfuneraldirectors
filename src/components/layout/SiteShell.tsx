// src/components/layout/SiteShell.tsx
import { draftMode } from "next/headers";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MaintenancePage } from "@/components/maintenance/MaintenancePage";
import { getMaintenanceSettings } from "@/lib/queries/maintenance";
import { getSiteContent } from "@/lib/queries/site";

// Header, page and footer, or the maintenance page while that switch is on in WordPress
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [site, maintenance] = await Promise.all([getSiteContent(), getMaintenanceSettings()]);

  // The team opens the real site with the secret link (/api/maintenance-access)
  if (maintenance?.enabled && !(await draftMode()).isEnabled) {
    return (
      <>
        <meta name="robots" content="noindex, nofollow" />
        <MaintenancePage settings={maintenance} />
      </>
    );
  }

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header site={site} />
      <div className="flex-1">{children}</div>
      <Footer site={site} />
    </div>
  );
}
