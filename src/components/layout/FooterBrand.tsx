// src/components/layout/FooterBrand.tsx
import { Logo } from "@/components/layout/Logo";
import type { SiteImage } from "@/types/site";

interface FooterBrandProps {
  logo?: SiteImage;
  name: string;
  description: string;
}

export function FooterBrand({ logo, name, description }: FooterBrandProps) {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      {/* White card lifts the logo off the tinted background */}
      <div className=" ">
        <Logo logo={logo} name={name} />
      </div>
      {description && <p className="mt-6 max-w-sm text-base leading-8">{description}</p>}
    </div>
  );
}
