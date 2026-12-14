// src/components/layout/Logo.tsx
import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/types/site";

export function Logo({ logo, name }: { logo?: SiteImage; name: string }) {
  return (
    <Link href="/" className="block shrink-0">
      {logo ? (
        <Image
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={logo.alt}
          loading="eager"
          className="h-auto w-40 min-[375px]:w-44 sm:w-52 lg:w-56"
        />
      ) : (
        // Site name from WordPress until a logo is chosen
        <span className="block max-w-56 py-2 font-heading text-xl font-semibold leading-tight text-ink-dark">{name}</span>
      )}
    </Link>
  );
}
