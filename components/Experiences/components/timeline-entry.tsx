"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/portfolio/components/use-reveal";
import type { TExperienceData } from "@/portfolio/utils/types";
import CompanyLogo from "@/portfolio/components/company-logo";
import { ExternalLinkIcon } from "@/portfolio/components/icons";

type TimelineEntryProps = {
  experience: TExperienceData;
  delayMs?: number;
  className?: string;
};

export default function TimelineEntry({
  experience,
  delayMs = 0,
  className,
}: TimelineEntryProps) {
  const ref = useReveal<HTMLLIElement>();
  const { workInfo, additionalInfo } = experience;
  const { title, subtitle, location, startDate, endDate, logo } = workInfo;
  const { description, bullets, skills, project } = additionalInfo;

  const dateLabel = startDate
    ? `${startDate} — ${endDate ?? "Present"}`
    : null;

  return (
    <li
      ref={ref}
      className={`reveal py-7 first:pt-2 last:pb-0 ${className ?? ""}`}
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          {logo ? (
            <CompanyLogo
              src={logo.src}
              alt=""
              monogram={logo.monogram}
              tone={logo.tone}
            />
          ) : null}

          <div className="min-w-0">
            <h3 className="text-heading-row text-foreground">{title}</h3>
            <p className="text-small text-foreground/90 mt-0.5">{subtitle}</p>
          </div>
        </div>

        <div className="text-xs font-mono text-muted shrink-0 sm:text-right pl-[58px] sm:pl-0">
          {dateLabel ? (
            <span className="text-accent font-medium uppercase tracking-wider">
              {dateLabel}
            </span>
          ) : null}
          <span className="mx-2 text-muted" aria-hidden="true">
            ·
          </span>
          <span>{location}</span>
        </div>
      </div>

      <div className="sm:pl-[58px]">
        {bullets && bullets.length > 0 ? (
          <ul className="list-disc list-outside marker:text-muted text-small text-muted mt-4 pl-4 flex flex-col gap-1.5 leading-relaxed">
            {bullets.map((bullet) => (
              <li key={bullet.slice(0, 40)}>{bullet}</li>
            ))}
          </ul>
        ) : description ? (
          <p className="text-small text-muted mt-4 leading-relaxed">
            {description}
          </p>
        ) : null}

        {skills && skills.length > 0 ? (
          <p className="text-xs font-mono text-muted mt-4 pt-3 border-t border-border/80 flex flex-wrap gap-x-2 gap-y-1">
            {skills.slice(0, 5).map((skill, i, arr) => (
              <span key={skill}>
                {skill}
                {i < arr.length - 1 ? (
                  <span className="ml-2 text-muted" aria-hidden="true">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </p>
        ) : null}

        {project?.projectOutputLink ? (
          <a
            href={project.projectOutputLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View deployed output for ${subtitle} (opens in a new tab)`}
            className="group inline-flex min-h-[44px] items-center gap-2 mt-3 px-3.5 py-2 rounded-[4px] border border-accent/70 bg-surface text-xs font-mono font-medium text-foreground transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ExternalLinkIcon className="size-4 shrink-0 text-accent" />
            <span>View deployed output</span>
          </a>
        ) : null}
      </div>
    </li>
  );
}
