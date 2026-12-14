// src/components/ui/MovingBackground.tsx
const CIRCLE = "absolute size-72 rounded-full bg-radial from-accent-soft/30 via-accent-soft/15 to-transparent to-70% motion-safe:animate-grow lg:size-[32rem]";

export function MovingBackground() {
  return (
    // Each circle is centred on the screen edge, so only half of it shows
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`top-10 -left-36 lg:-top-50 lg:-left-64 ${CIRCLE}`} />
    </div>
  );
}
