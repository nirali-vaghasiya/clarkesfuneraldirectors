// src/hooks/useSwipe.ts
import { useRef, type TouchEvent } from "react";

const MIN_DISTANCE = 45;

// Swipe left or right on touch screens to move between photos
export function useSwipe(onStep: (step: 1 | -1) => void) {
  const startX = useRef<number | null>(null);

  return {
    onTouchStart: (event: TouchEvent) => {
      // A second finger means pinch zoom, not a swipe
      startX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
    },
    onTouchEnd: (event: TouchEvent) => {
      if (startX.current === null) return;
      const distance = event.changedTouches[0].clientX - startX.current;
      startX.current = null;
      if (Math.abs(distance) >= MIN_DISTANCE) onStep(distance < 0 ? 1 : -1);
    },
  };
}
