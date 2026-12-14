// src/components/ui/Ornament.tsx
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-12 bg-linear-to-r from-transparent to-accent" />
      <span className="size-2 rotate-45 border border-accent" />
      <span className="h-px w-12 bg-linear-to-l from-transparent to-accent" />
    </div>
  );
}
