"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type {
  TProjectArchitectureItem,
  TProjectImage,
} from "@/portfolio/utils/types";
import ImageLightbox from "@/portfolio/components/image-lightbox";
import SeeMore from "@/portfolio/components/see-more";
import Accordion, { type AccordionItemData } from "@/portfolio/components/accordion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CodeIcon,
  ExpandIcon,
  ExternalLinkIcon,
  LockIcon,
  MessageSquareIcon,
} from "@/portfolio/components/icons";

export type FeaturedProjectCardProps = {
  index: number;
  isWideFeatured?: boolean;
  title: string;
  tags: readonly string[];
  context?: string;
  description: string;
  role?: string;
  status?: string;
  statusNote?: string;
  isPrivateRepo?: boolean;
  walkthroughAvailable?: boolean;
  highlights?: readonly string[];
  architectureNotes?: readonly TProjectArchitectureItem[];
  images?: readonly TProjectImage[];
  fallbackImageSrc?: string;
  fallbackImageAlt?: string;
  liveUrl?: string;
  sourceUrl?: string;
  serverSourceUrl?: string;
};

export default function FeaturedProjectCard({
  index,
  isWideFeatured = false,
  title,
  tags,
  context,
  description,
  role,
  status,
  statusNote,
  isPrivateRepo,
  walkthroughAvailable,
  highlights,
  architectureNotes,
  images,
  fallbackImageSrc,
  fallbackImageAlt,
  liveUrl,
  sourceUrl,
  serverSourceUrl,
}: FeaturedProjectCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const galleryImages: readonly TProjectImage[] =
    images && images.length > 0
      ? images
      : fallbackImageSrc
        ? [
            {
              src: fallbackImageSrc,
              alt: fallbackImageAlt ?? title,
              caption: title,
            },
          ]
        : [];

  const currentImage = galleryImages[activeImageIndex] ?? galleryImages[0];
  const hasMultipleImages = galleryImages.length > 1;
  const paddedIndex = String(index).padStart(2, "0");
  const hasBothSources = Boolean(sourceUrl && serverSourceUrl);
  const sourceLabel = hasBothSources ? "Web Source" : "Source";

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev > 0 ? prev - 1 : galleryImages.length - 1,
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) =>
      prev < galleryImages.length - 1 ? prev + 1 : 0,
    );
  };

  const handleCarouselKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultipleImages) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrevImage();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNextImage();
    }
  };

  const handleRequestWalkthrough = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:prefill-contact", {
          detail: {
            subject: `Walkthrough request: ${title}`,
            message: `Hi Darenz, I would like to schedule a brief walkthrough of ${title}.`,
          },
        }),
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      } else {
        window.location.hash = "#contact";
      }
    }
  };

  const statusDotClass =
    status === "Production"
      ? "bg-emerald-600 dark:bg-emerald-400"
      : status === "In Progress"
        ? "bg-accent"
        : "bg-muted";

  const accordionItems: AccordionItemData[] =
    architectureNotes && architectureNotes.length > 0
      ? [
          {
            id: "implementation-deep-dive",
            eyebrow: "DEEP DIVE",
            title: `Implementation details (${architectureNotes.length} areas)`,
            children: architectureNotes.map((note, idx) => ({
              id: `stage-${idx + 1}`,
              eyebrow: `0${idx + 1}`,
              title: note.title,
              content: <p>{note.detail}</p>,
            })),
          },
        ]
      : [];

  const renderMediaBlock = () => {
    if (galleryImages.length === 0 || !currentImage) return null;

    return (
      <div
        role={hasMultipleImages ? "region" : undefined}
        aria-roledescription={hasMultipleImages ? "carousel" : undefined}
        aria-label={hasMultipleImages ? `${title} screenshots` : undefined}
        onKeyDown={handleCarouselKeyDown}
        className="flex flex-col gap-2.5"
      >
        {hasMultipleImages ? (
          <p role="status" aria-live="polite" className="sr-only">
            Slide {activeImageIndex + 1} of {galleryImages.length}:{" "}
            {currentImage.alt}
          </p>
        ) : null}

        <div className="relative w-full aspect-[16/10] rounded-[6px] overflow-hidden border border-border-control bg-background group flex items-center justify-center">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="size-full cursor-zoom-in relative block text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
            aria-label={`Enlarge ${title} screenshot: ${
              currentImage.caption ?? currentImage.alt
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage.src}
                initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: shouldReduceMotion ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                className="relative size-full"
              >
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  priority={index <= 2}
                  sizes={
                    isWideFeatured
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 100vw, 33vw"
                  }
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>

            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-xs font-mono border border-border-control bg-background/95 text-foreground backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <span>Enlarge</span>
              <ExpandIcon className="size-3.5" />
            </span>
          </button>

          {hasMultipleImages ? (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label={`Previous ${title} screenshot`}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 grid place-items-center size-11 rounded-[4px] border border-border-control bg-background/95 text-foreground backdrop-blur-xs transition-colors hover:border-accent hover:text-accent cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ChevronLeftIcon className="size-4" />
              </button>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label={`Next ${title} screenshot`}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 grid place-items-center size-11 rounded-[4px] border border-border-control bg-background/95 text-foreground backdrop-blur-xs transition-colors hover:border-accent hover:text-accent cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ChevronRightIcon className="size-4" />
              </button>
            </>
          ) : null}
        </div>

        {hasMultipleImages ? (
          <>
            <div className="flex items-center gap-2 overflow-x-auto py-0.5 px-0.5 no-scrollbar w-full">
              {galleryImages.map((img, idx) => {
                const isActive = idx === activeImageIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`View slide ${idx + 1} of ${galleryImages.length}: ${img.caption ?? img.alt}`}
                    className={`relative h-11 w-14 min-w-[44px] shrink-0 rounded-[4px] overflow-hidden border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "border-accent ring-2 ring-accent"
                        : "border-border-control opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}
              <span
                aria-hidden="true"
                className="ml-auto text-xs font-mono text-muted shrink-0 pl-1"
              >
                {activeImageIndex + 1}/{galleryImages.length}
              </span>
            </div>

            {currentImage.caption ? (
              <p className="text-xs font-mono text-muted">
                {currentImage.caption}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    );
  };

  const renderCopyBlock = () => (
    <div className="flex flex-col">
      <h3 className="text-heading text-foreground">{title}</h3>

      {context ? (
        <div className="mt-3">
          <p className="text-xs font-mono uppercase tracking-wider text-muted">
            Context &amp; Problem
          </p>
          <p className="text-small text-foreground mt-1 leading-relaxed">
            {context}
          </p>
        </div>
      ) : null}

      <div className="mt-3">
        <p className="text-xs font-mono uppercase tracking-wider text-muted">
          {highlights && highlights.length > 0
            ? "Architecture & Decisions"
            : "Summary"}
        </p>
        <p className="text-small text-muted mt-1 leading-relaxed">
          {description}
        </p>

        {highlights && highlights.length > 0 ? (
          <SeeMore
            items={highlights}
            visibleCount={1}
            contextLabel={title}
          />
        ) : null}
      </div>

      {accordionItems.length > 0 ? (
        <div className="mt-4">
          <Accordion items={accordionItems} headingLevel={4} level={1} />
        </div>
      ) : null}
    </div>
  );

  const renderFooterBlock = () => (
    <div className="mt-auto pt-5">
      <div className="pt-4 border-t border-border">
        <p className="text-xs font-mono text-muted flex flex-wrap gap-x-2 gap-y-1">
        {tags.slice(0, 5).map((tag, i, arr) => (
          <span key={tag}>
            {tag}
            {i < arr.length - 1 ? (
              <span className="ml-2 text-muted" aria-hidden="true">
                ·
              </span>
            ) : null}
          </span>
        ))}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono">
        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live demo of ${title} (opens in a new tab)`}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-accent bg-accent px-3.5 py-2 font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ExternalLinkIcon className="size-4 shrink-0" />
            <span>Live Demo</span>
          </a>
        ) : null}

        {walkthroughAvailable ? (
          <button
            type="button"
            onClick={handleRequestWalkthrough}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-accent/70 bg-background px-3.5 py-2 font-medium text-foreground transition-colors hover:border-accent hover:bg-accent/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <MessageSquareIcon className="size-4 shrink-0 text-accent" />
            <span>Request Walkthrough</span>
          </button>
        ) : null}

        {sourceUrl ? (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${sourceLabel.toLowerCase()} of ${title} on GitHub (opens in a new tab)`}
            className={`group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3.5 py-2 font-medium text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              !liveUrl
                ? "border-accent/70 bg-background hover:border-accent hover:bg-accent/10"
                : "border-border-control bg-background/80 hover:border-accent hover:text-accent"
            }`}
          >
            <CodeIcon
              className={`size-4 shrink-0 transition-colors ${
                !liveUrl
                  ? "text-accent"
                  : "text-muted group-hover:text-accent"
              }`}
            />
            <span>{sourceLabel}</span>
          </a>
        ) : null}

        {serverSourceUrl ? (
          <a
            href={serverSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View API source of ${title} on GitHub (opens in a new tab)`}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-border-control bg-background/80 px-3.5 py-2 font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <CodeIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
            <span>API Source</span>
          </a>
        ) : null}

          {isPrivateRepo && !sourceUrl ? (
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-border bg-surface-subtle px-3 py-2 text-xs font-mono text-muted">
              <LockIcon className="size-4 shrink-0" />
              <span>Private Repository</span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <article
      className={`min-w-0 rounded-[6px] border border-border-control bg-surface p-4 sm:p-6 flex flex-col h-full ${
        isWideFeatured ? "col-span-full" : ""
      }`}
    >
      <div className="flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border text-xs font-mono text-muted">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-foreground font-semibold">{paddedIndex}</span>
            {status ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] border border-border-control bg-surface-subtle text-xs font-medium uppercase tracking-wider text-foreground">
                <span
                  className={`size-2 rounded-full ${statusDotClass}`}
                  aria-hidden="true"
                />
                {status}
              </span>
            ) : null}
            {role ? (
              <span className="inline-flex items-center gap-2">
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>{role}</span>
              </span>
            ) : null}
          </div>

          {statusNote ? <span className="text-muted">{statusNote}</span> : null}
        </div>

        {isWideFeatured ? (
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-6 min-w-0">{renderMediaBlock()}</div>
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between h-full">
              {renderCopyBlock()}
              {renderFooterBlock()}
            </div>
          </div>
        ) : (
          <>
            <div className="mt-5">{renderMediaBlock()}</div>
            <div className="mt-5">{renderCopyBlock()}</div>
          </>
        )}
      </div>

      {!isWideFeatured ? renderFooterBlock() : null}

      <ImageLightbox
        isOpen={lightboxOpen}
        images={galleryImages}
        initialIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </article>
  );
}
