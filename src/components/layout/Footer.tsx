// src/components/layout/Footer.tsx
import { FooterBottom } from "@/components/layout/FooterBottom";
import { FooterBrand } from "@/components/layout/FooterBrand";
import { FooterContact } from "@/components/layout/FooterContact";
import { FooterCta } from "@/components/layout/FooterCta";
import { FooterLinks } from "@/components/layout/FooterLinks";
import { Container } from "@/components/ui/Container";
import type { SiteContent } from "@/types/site";

export function Footer({ site }: { site: SiteContent }) {
  return (
    <footer className="bg-linear-to-b from-bg to-tint text-sm text-ink">
      <Container className="pt-14 lg:pt-24">
        <div>
          <FooterCta site={site} />
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-20 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterBrand site={site} />
          </div>
          <FooterLinks items={site.menu} />
          <FooterContact site={site} />
        </div>
      </Container>

      <FooterBottom credit={site.credit} />
    </footer>
  );
}
