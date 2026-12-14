// src/components/maintenance/MaintenanceBlock.tsx
import Image from "next/image";
import { asStyle, fontFamily } from "@/lib/maintenance-style";
import type { MaintenanceModule } from "@/types/maintenance";

// Real size comes from CSS; these only give next/image a ratio
const LOGO_FALLBACK = 300;

function pixels(value: string | null): number {
  const match = value?.match(/^(\d+(?:\.\d+)?)px$/);
  return match ? Math.round(Number(match[1])) : LOGO_FALLBACK;
}

// One block of the maintenance page: logo, heading or text
export function MaintenanceBlock({ block }: { block: MaintenanceModule }) {
  const box = { textAlign: "center" as const, ...asStyle(block.box) };

  if (block.type === "logo") {
    if (!block.src) return null;
    return (
      <div style={box}>
        <Image
          src={block.src}
          alt={block.title}
          width={pixels(block.width)}
          height={pixels(block.height)}
          unoptimized
          className="mx-auto h-auto max-w-full"
          style={{ width: block.width ?? undefined, height: block.height ?? undefined }}
        />
      </div>
    );
  }

  const style = { ...asStyle(block.style), fontFamily: fontFamily(block.font) };
  const link = "[&_a]:text-[var(--maintenance-link)] [&_a]:underline";

  if (block.type === "header") {
    return (
      <div style={box}>
        <h1
          className={`font-normal ${link}`}
          style={style}
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      </div>
    );
  }

  return (
    <div style={box}>
      <div className={link} style={style} dangerouslySetInnerHTML={{ __html: block.html }} />
    </div>
  );
}
