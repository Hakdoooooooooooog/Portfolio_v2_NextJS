"use client";

import { useState } from "react";
import ProjectThumbnail from "./project-thumbnail";
import {
  ChevronDownIcon,
  CodeIcon,
  ExternalLinkIcon,
  LayersIcon,
  TagIcon,
} from "@/portfolio/components/icons";

const MAX_VISIBLE_TAGS = 4;

export type CompactProjectRowProps = {
  index: number;
  title: string;
  tags: readonly string[];
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  liveUrl?: string;
  sourceUrl?: string;
  serverSourceUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
};

export default function CompactProjectRow({
  index,
  title,
  tags,
  description,
  imageSrc,
  imageAlt,
  liveUrl,
  sourceUrl,
  serverSourceUrl,
  releaseUrl,
  releaseLabel = "Release",
}: CompactProjectRowProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleTags = expanded ? tags : tags.slice(0, MAX_VISIBLE_TAGS);
  const overflow = tags.length - MAX_VISIBLE_TAGS;

  const paddedIndex = String(index).padStart(2, "0");
  const hasBothSources = Boolean(sourceUrl && serverSourceUrl);
  const sourceLabel = hasBothSources ? "Web Source" : "Source";
  const placeholderKind = sourceUrl ? "API" : "PROTOTYPE";

  return (
    <article className="h-full flex flex-col gap-4 rounded-[6px] border border-border-control bg-surface p-4 sm:p-5">
      <div className="relative w-full aspect-[16/10] shrink-0 rounded-[4px] overflow-hidden border border-border-control bg-background">
        {imageSrc ? (
          <ProjectThumbnail src={imageSrc} alt={imageAlt ?? title} />
        ) : (
          <div
            aria-hidden="true"
            className="size-full flex flex-col items-center justify-center gap-1.5 bg-surface-subtle text-muted px-3 select-none"
          >
            {sourceUrl ? (
              <CodeIcon className="size-5 text-accent" />
            ) : (
              <LayersIcon className="size-5 text-accent" />
            )}
            <span className="text-[11px] font-mono font-medium tracking-wider uppercase text-foreground/80">
              {paddedIndex} · {placeholderKind}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-mono text-muted shrink-0">
            {paddedIndex}
          </span>
          <h3 className="text-heading-row text-foreground">{title}</h3>
        </div>

        <p className="text-small text-muted mt-1.5 leading-relaxed">
          {description}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-border">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted">
              {visibleTags.map((tag, i) => (
                <span key={tag}>
                  {tag}
                  {i < visibleTags.length - 1 || overflow > 0 ? (
                    <span className="ml-2 text-muted" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
              {overflow > 0 ? (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="inline-flex min-h-[44px] items-center gap-1 px-1.5 text-foreground transition-colors hover:text-accent underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>{expanded ? "Show less" : `+${overflow} more`}</span>
                  <ChevronDownIcon
                    className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : null}
            </div>

            {liveUrl || sourceUrl || serverSourceUrl || releaseUrl ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
                {liveUrl ? (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live demo of ${title} (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 px-1.5 -ml-1.5 text-foreground transition-colors hover:text-accent hover:underline underline-offset-4"
                  >
                    <ExternalLinkIcon className="size-4 shrink-0 text-accent" />
                    <span>Live Demo</span>
                  </a>
                ) : null}

                {sourceUrl ? (
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${sourceLabel.toLowerCase()} of ${title} on GitHub (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 px-1.5 -ml-1.5 text-foreground transition-colors hover:text-accent hover:underline underline-offset-4"
                  >
                    <CodeIcon className="size-4 shrink-0 text-accent" />
                    <span>{sourceLabel}</span>
                  </a>
                ) : null}

                {serverSourceUrl ? (
                  <a
                    href={serverSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View API source of ${title} on GitHub (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 px-1.5 text-foreground transition-colors hover:text-accent hover:underline underline-offset-4"
                  >
                    <CodeIcon className="size-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
                    <span>API Source</span>
                  </a>
                ) : null}

                {releaseUrl ? (
                  <a
                    href={releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${releaseLabel} of ${title} on GitHub (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 px-1.5 text-foreground transition-colors hover:text-accent hover:underline underline-offset-4"
                  >
                    <TagIcon className="size-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
                    <span>{releaseLabel}</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
