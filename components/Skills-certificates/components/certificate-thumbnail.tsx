"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/portfolio/components/image-lightbox";

type CertificateThumbnailProps = {
  src: string;
  alt: string;
};

export default function CertificateThumbnail({
  src,
  alt,
}: CertificateThumbnailProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Enlarge ${alt}`}
        className="relative size-full min-h-[44px] min-w-[44px] bg-background cursor-zoom-in transition-colors hover:bg-accent/10 block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="128px"
          className="object-contain p-1.5"
        />
      </button>

      <ImageLightbox
        isOpen={isOpen}
        images={[{ src, alt }]}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
