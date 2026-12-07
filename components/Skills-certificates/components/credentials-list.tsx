"use client";

import { useState } from "react";
import type { TCertificate } from "@/portfolio/utils/types";
import CompactCertificateRow from "./compact-certificate-row";
import { ChevronDownIcon } from "@/portfolio/components/icons";

const MAX_REVEAL_DELAY_MS = 250;
const CERT_DELAY_MS = 45;

type CredentialsListProps = {
  topCredentials: readonly TCertificate[];
  moreCredentials: readonly TCertificate[];
  totalCount: number;
};

export default function CredentialsList({
  topCredentials,
  moreCredentials,
  totalCount,
}: CredentialsListProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div>
      <ul className="mt-6 list-none p-0 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {topCredentials.map((cert, i) => {
          const verifyHref =
            cert.link.href && cert.link.href !== "#"
              ? cert.link.href
              : undefined;

          return (
            <li
              key={cert.id}
              className="rounded-[6px] border border-border-control bg-surface p-4"
            >
              <CompactCertificateRow
                title={cert.metadata?.title ?? cert.alt}
                issuer={cert.metadata?.issuer ?? ""}
                date={cert.metadata?.date ?? ""}
                alt={cert.alt}
                imageSrc={cert.src}
                verifyHref={verifyHref}
                delayMs={Math.min(i * CERT_DELAY_MS, MAX_REVEAL_DELAY_MS)}
              />
            </li>
          );
        })}
      </ul>

      {moreCredentials.length > 0 ? (
        <>
          {showAll ? (
            <ul
              id="more-credentials"
              className="mt-6 list-none p-0 grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-border pt-2"
            >
              {moreCredentials.map((cert, i) => {
                const verifyHref =
                  cert.link.href && cert.link.href !== "#"
                    ? cert.link.href
                    : undefined;

                const lastRowStart =
                  moreCredentials.length % 2 === 0
                    ? moreCredentials.length - 2
                    : moreCredentials.length - 1;
                const mobileBorder =
                  i < moreCredentials.length - 1
                    ? "border-b border-border"
                    : "";
                const desktopBorder =
                  i < lastRowStart
                    ? "md:border-b md:border-border"
                    : "md:border-b-0";

                return (
                  <li
                    key={cert.id}
                    className={`${mobileBorder} ${desktopBorder}`}
                  >
                    <CompactCertificateRow
                      title={cert.metadata?.title ?? cert.alt}
                      issuer={cert.metadata?.issuer ?? ""}
                      date={cert.metadata?.date ?? ""}
                      alt={cert.alt}
                      imageSrc={cert.src}
                      verifyHref={verifyHref}
                      disableReveal
                    />
                  </li>
                );
              })}
            </ul>
          ) : null}

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="more-credentials"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-border-control bg-surface px-4 py-2.5 text-xs font-mono font-medium text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>
                {showAll
                  ? "Show fewer"
                  : `Show all ${totalCount} credentials`}
              </span>
              <ChevronDownIcon
                className={`size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
