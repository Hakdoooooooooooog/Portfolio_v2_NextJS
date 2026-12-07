import { aboutData, socialLinks } from "@/portfolio/utils/constants";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/portfolio/components/icons";

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer aria-label="Footer" className="w-full border-t border-border py-8">
      <div className="container-page flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted">
        <p>
          © {currentYear} {aboutData.name}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          {socialLinks.map((s) => {
            const SocialIcon =
              s.type === "linkedin" ? LinkedInIcon : GitHubIcon;

            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} profile (opens in a new tab)`}
                className="group inline-flex min-h-[44px] items-center gap-1.5 px-1.5 text-foreground hover:text-accent transition-colors underline-offset-4 hover:underline"
              >
                <SocialIcon className="size-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
                <span>{s.label}</span>
                <ArrowUpRightIcon className="size-4 shrink-0" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
