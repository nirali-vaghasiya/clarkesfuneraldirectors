// src/components/layout/Footer.tsx
import { FooterBottom } from "@/components/layout/FooterBottom";
import { FooterBrand } from "@/components/layout/FooterBrand";
import { FooterContact } from "@/components/layout/FooterContact";
import { FooterCta } from "@/components/layout/FooterCta";
import { FooterLinks } from "@/components/layout/FooterLinks";
import { Container } from "@/components/ui/Container";
import type { SiteContent } from "@/types/site";

export function Footer({ site }: { site: SiteContent }) {
  const { footer, name } = site;

  return (
    <footer className="bg-linear-to-b from-bg to-tint text-sm text-ink">
      <Container className="pt-14 lg:pt-24">
        <div>
          <FooterCta title={footer.ctaTitle} phone={footer.phone} />
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-20 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterBrand logo={footer.logo} name={name} description={footer.description} />
          </div>
          <FooterLinks title={footer.menuTitle} items={footer.menu} />
          <FooterContact footer={footer} />
        </div>
      </Container>

      <FooterBottom copyright={footer.copyright} credit={footer.creditLink} />
    </footer>
  );
}
