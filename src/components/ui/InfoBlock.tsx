// src/components/ui/InfoBlock.tsx
export function InfoBlock({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-tint text-accent-deep">{icon}</span>
      <h2 className="mt-4 font-serif text-2xl text-accent-deep">{label}</h2>
      <div className="mt-2 text-base leading-8 text-muted lg:text-lg">{children}</div>
    </div>
  );
}
