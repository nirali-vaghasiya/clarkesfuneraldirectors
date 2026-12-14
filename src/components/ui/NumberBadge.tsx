// src/components/ui/NumberBadge.tsx
export function NumberBadge({ number, className = "" }: { number: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex size-14 items-center justify-center rounded-full border-4 border-bg bg-primary-alt font-serif text-xl font-semibold text-bg shadow-md ${className}`}>
      0{number}
    </span>
  );
}
