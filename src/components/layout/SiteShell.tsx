// src/components/layout/SiteShell.tsx
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteContent } from "@/lib/queries/site";

// Header, page and footer. The maintenance page is the only route without it.
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const site = await getSiteContent();

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header site={site} />
      <div className="flex-1">{children}</div>
      <Footer site={site} />
    </div>
  );
}
