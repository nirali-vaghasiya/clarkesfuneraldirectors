// src/components/ui/DotSpotlight.tsx
"use client";

import { useEffect, useRef } from "react";

export function DotSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const area = layer?.parentElement;
    if (!layer || !area) return;

    // Write to the element directly so the section never re-renders
    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      layer.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
      layer.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
      layer.dataset.active = "true";
    };
    const leave = () => delete layer.dataset.active;

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    // Mouse: a soft light and dots glide after the cursor. Touch screens: dots stay in two corners.
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 transition-[--spot-x,--spot-y,opacity] duration-700 ease-out motion-reduce:transition-none pointer-fine:opacity-0 pointer-fine:data-[active]:opacity-100">
      <div className="absolute inset-0 hidden bg-[radial-gradient(circle_260px_at_var(--spot-x)_var(--spot-y),var(--color-accent-soft),transparent)] opacity-25 pointer-fine:block" />
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-accent)_1.5px,transparent_1.5px)] bg-[length:22px_22px] [mask-image:radial-gradient(circle_at_top_right,black,transparent_45%),radial-gradient(circle_at_bottom_left,black,transparent_40%)] pointer-fine:[mask-image:radial-gradient(circle_240px_at_var(--spot-x)_var(--spot-y),black,transparent)]" />
    </div>
  );
}
