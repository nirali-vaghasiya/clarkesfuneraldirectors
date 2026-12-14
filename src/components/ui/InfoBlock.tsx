// src/components/ui/InfoBlock.tsx
import { BODY, H3 } from "@/lib/typography";
export function InfoBlock({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-tint text-accent-deep">{icon}</span>
      {label && <h2 className={`mt-4 ${H3} text-accent-deep`}>{label}</h2>}
      <div className={`mt-2 ${BODY} text-muted`}>{children}</div>
    </div>
  );
}
