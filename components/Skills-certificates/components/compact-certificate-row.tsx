"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/portfolio/components/use-reveal";
import CertificateThumbnail from "./certificate-thumbnail";
import { BadgeCheckIcon } from "@/portfolio/components/icons";

type CompactCertificateRowProps = {
  title: string;
  issuer: string;
  date: string;
  alt: string;
  imageSrc?: string;
  verifyHref?: string;
  delayMs?: number;
  disableReveal?: boolean;
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function CompactCertificateRow({
  title,
  issuer,
  date,
  alt,
  imageSrc,
  verifyHref,
  delayMs = 0,
  disableReveal = false,
}: CompactCertificateRowProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <article
      ref={disableReveal ? undefined : ref}
      className={`${disableReveal ? "" : "reveal"} flex gap-3 sm:gap-4 py-2 min-w-0`}
      style={
        disableReveal
          ? undefined
          : ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties)
      }
    >
      {imageSrc ? (
        <div className="relative w-20 h-16 sm:w-24 sm:h-20 shrink-0 rounded-[4px] overflow-hidden border border-border-control bg-background">
          <CertificateThumbnail src={imageSrc} alt={alt} />
        </div>
      ) : null}

      <div className="flex-1 min-w-0">
        <h3 className="text-heading-row text-foreground">{title}</h3>
        <p className="text-xs font-mono text-muted mt-1.5">
          {issuer} · {formatDate(date)}
        </p>
        {verifyHref ? (
          <a
            href={verifyHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Verify ${title} credential (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center gap-1.5 mt-2 px-2.5 py-2 -ml-2.5 rounded-[4px] text-xs font-mono font-medium text-foreground transition-colors hover:text-accent hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <BadgeCheckIcon className="size-4 shrink-0 text-accent" />
            <span>Verify credential</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
