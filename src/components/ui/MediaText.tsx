// src/components/ui/MediaText.tsx
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { StoryText } from "@/components/ui/StoryText";
import type { ContentImage } from "@/types/home";

interface MediaTextProps {
  title: string;
  image: ContentImage;
  paragraphs: string[];
  // Puts the photo on the right on wide screens
  reverse?: boolean;
  tone?: "tint" | "plain";
}

export function MediaText({ title, image, paragraphs, reverse = false, tone = "plain" }: MediaTextProps) {
  return (
    <section className={`relative isolate overflow-hidden py-14 lg:py-24 ${tone === "tint" ? "bg-tint" : "bg-bg"}`}>
      {tone === "plain" && <MovingBackground />}
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        {/* A shifted panel frames the photo, which is not stretched past its real size */}
        <div className={`relative mx-auto w-full max-w-2xl ${reverse ? "lg:order-last" : ""}`}>
          <div aria-hidden="true" className={`absolute inset-0 translate-y-3 rounded-3xl sm:translate-y-5 ${reverse ? "translate-x-2 sm:translate-x-5" : "-translate-x-2 sm:-translate-x-5"} ${tone === "tint" ? "bg-bg" : "bg-tint"}`} />
          <div className="group relative aspect-4/3 overflow-hidden rounded-3xl shadow-lg sm:aspect-[12/5]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none" />
          </div>
        </div>
        <div className="min-w-0">
          <StoryText title={title} paragraphs={paragraphs} />
        </div>
      </Container>
    </section>
  );
}
