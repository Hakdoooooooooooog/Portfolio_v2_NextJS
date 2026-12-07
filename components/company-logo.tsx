"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Company / organization logo badge for Experience timeline headers.
 *
 * Expected logo file paths in `public/logos/` when real brand assets are added:
 * - GP Synergia Technologies Corp. / Kubernlabs Inc.: `/logos/gp-synergia.png` (or `.svg`)
 * - City Government of General Trias (ICT E-Library): `/logos/general-trias.png` (or `.svg`)
 *
 * Renders inside a neutral light-backed 44x44px container so dark logos remain
 * crisp in dark mode, falling back cleanly to a geometric monogram seal if no
 * `src` is provided or an asset fails to load.
 */
export type CompanyLogoProps = {
  /** Optional path under `public/`, e.g. `/logos/gp-synergia.png`. */
  src?: string;
  /** Accessible alt text. Keep empty ("") when adjacent to the visible company name. */
  alt?: string;
  /** Short 2–3 character monogram shown in the fallback seal. */
  monogram: string;
  /** Optional subtle accent tint for distinguishing organizations in fallback mode. */
  tone?: "corporate" | "civic";
};

export default function CompanyLogo({
  src,
  alt = "",
  monogram,
  tone = "corporate",
}: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  const badgeColors =
    tone === "civic"
      ? "bg-[#f3f5fc] border-[#434978]/35 text-[#1a1e4d]"
      : "bg-[#f7f7fb] border-[#434978]/35 text-[#0a0f2c]";

  return (
    <div
      className={`relative size-11 shrink-0 rounded-lg border border-border-control bg-[#f7f7fb] overflow-hidden grid place-items-center shadow-2xs`}
      aria-hidden={alt === "" ? true : undefined}
    >
      {showImage && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="44px"
          className="object-contain p-1.5"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className={`size-full grid place-items-center ${badgeColors} relative`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-[5px] border border-[#434978]/20 pointer-events-none"
          />
          <span className="font-mono text-xs font-bold tracking-tight">
            {monogram}
          </span>
        </div>
      )}
    </div>
  );
}
