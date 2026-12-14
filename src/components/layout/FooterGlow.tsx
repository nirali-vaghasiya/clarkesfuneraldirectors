// src/components/layout/FooterGlow.tsx
export function FooterGlow() {
  return (
    // Soft light that fades to nothing, so no shape edge is visible
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-64 -right-32 size-[36rem] rounded-full bg-radial from-accent-soft/35 to-transparent to-70% motion-safe:animate-float" />
      <div className="absolute -bottom-72 -left-32 size-[36rem] rounded-full bg-radial from-accent-soft/20 to-transparent to-70% motion-safe:animate-float motion-safe:[animation-delay:-3s]" />
    </div>
  );
}
