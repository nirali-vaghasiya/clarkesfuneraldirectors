// src/components/ui/GallerySection.tsx
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { Ornament } from "@/components/ui/Ornament";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import type { GalleryItem } from "@/types/gallery";

export function GallerySection({ items, note }: { items: GalleryItem[]; note?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-alt py-14 lg:py-24">
      <MovingBackground />
      <Container>
        <PhotoGallery items={items} />
        {note && (
          <div className="mt-12 flex flex-col items-center text-center lg:mt-16">
            <Ornament />
            <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug font-semibold text-balance text-ink-dark lg:text-3xl">{note}</p>
          </div>
        )}
      </Container>
    </section>
  );
}
