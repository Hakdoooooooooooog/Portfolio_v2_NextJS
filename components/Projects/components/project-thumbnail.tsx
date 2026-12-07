"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/portfolio/components/image-lightbox";
import { ExpandIcon } from "@/portfolio/components/icons";

type ProjectThumbnailProps = {
  src: string;
  alt: string;
};

export default function ProjectThumbnail({ src, alt }: ProjectThumbnailProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Enlarge ${alt}`}
        className="relative size-full min-h-[44px] min-w-[44px] bg-surface cursor-zoom-in transition-colors hover:bg-accent/10 block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center"
        />
        <span
          aria-hidden="true"
          className="md:hidden absolute bottom-1 right-1 grid place-items-center size-5 rounded bg-background/80 text-foreground backdrop-blur-xs border border-border-control"
        >
          <ExpandIcon className="size-3" />
        </span>
      </button>

      <ImageLightbox
        isOpen={isOpen}
        images={[{ src, alt }]}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
