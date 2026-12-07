"use client";

import { socialLinks } from "@/portfolio/utils/constants";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/portfolio/components/icons";

export default function ContactBlock({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
        {socialLinks.map(({ label, href, handle, type }) => {
          const SocialIcon = type === "linkedin" ? LinkedInIcon : GitHubIcon;

          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile${handle ? ` (${handle})` : ""} (opens in a new tab)`}
              className="group inline-flex min-h-[44px] items-center gap-2 px-2.5 py-2 rounded-[4px] text-small font-mono text-foreground hover:text-accent transition-colors underline-offset-4 hover:underline decoration-accent"
            >
              <SocialIcon className="size-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
              <span>{label}</span>
              <ArrowUpRightIcon className="size-4 shrink-0 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
