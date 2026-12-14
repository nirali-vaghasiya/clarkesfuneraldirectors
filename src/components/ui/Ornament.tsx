// src/components/ui/Ornament.tsx
// light = white line, for use on dark photos
export function Ornament({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-12 bg-linear-to-r from-transparent ${light ? "to-bg" : "to-accent"}`} />
      <span className={`size-2 rotate-45 border ${light ? "border-bg" : "border-accent"}`} />
      <span className={`h-px w-12 bg-linear-to-l from-transparent ${light ? "to-bg" : "to-accent"}`} />
    </div>
  );
}
