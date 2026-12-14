// src/components/ui/AudioPlayer.tsx
export function AudioPlayer({ src, title }: { src: string; title: string }) {
  // preload="none" so no sound file is downloaded until someone presses play
  return <audio controls preload="none" src={src} aria-label={`Audio: ${title}`} className="block w-full min-w-0" />;
}
