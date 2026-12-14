// src/components/layout/Logo.tsx
import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/types/site";

export function Logo({ logo }: { logo: SiteContent["logo"] }) {
  return (
    <Link href="/" className="block shrink-0">
      <Image
        src={logo.src}
        width={logo.width}
        height={logo.height}
        alt={logo.alt}
        loading="eager"
        className="h-auto w-40 min-[375px]:w-44 sm:w-52 lg:w-56"
      />
    </Link>
  );
}
