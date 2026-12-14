// src/components/layout/FooterBrand.tsx
import { Logo } from "@/components/layout/Logo";
import type { SiteContent } from "@/types/site";

export function FooterBrand({ site }: { site: SiteContent }) {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      {/* White card lifts the logo off the tinted background */}
      <div className=" ">
        <Logo logo={site.logo} />
      </div>
      <p className="mt-6 max-w-sm text-base leading-8">{site.tagline}</p>
    </div>
  );
}
