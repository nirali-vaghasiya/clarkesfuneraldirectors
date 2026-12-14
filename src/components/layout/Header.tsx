// src/components/layout/Header.tsx
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { TopBar } from "@/components/layout/TopBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { telHref } from "@/lib/tel-href";
import type { SiteContent } from "@/types/site";

export function Header({ site }: { site: SiteContent }) {
  return (
    <>
      <TopBar site={site} />
      {/* Only the logo row sticks, to leave more room on phones */}
      <header className="sticky top-0 z-50 border-b border-border bg-bg/95 shadow-sm backdrop-blur">
        <Container className="flex min-h-20 items-center justify-between gap-3 py-2 lg:min-h-28">
          <Logo logo={site.logo} name={site.name} />
          <DesktopNav items={site.menu} />
          {site.phone && (
            <div className="hidden xl:block">
              <ButtonLink href={telHref(site.phone)} icon={<PhoneIcon />}>
                {site.phone}
              </ButtonLink>
            </div>
          )}
          <MobileMenu items={site.menu} externalLink={site.externalLink} />
        </Container>
      </header>
    </>
  );
}
