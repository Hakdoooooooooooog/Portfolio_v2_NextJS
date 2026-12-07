import {
  CONTACT_EMAIL,
  RESUME_URL,
  aboutData,
  socialLinks,
} from "@/portfolio/utils/constants";
import {
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/portfolio/components/icons";
import CopyEmailButton from "./components/copy-email-button";
import ContactForm from "./components/contact-form";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="container-page py-16 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="text-eyebrow text-muted">Contact</p>

        <h2
          id="contact-heading"
          className="text-display-lg text-foreground mt-3"
        >
          Let&apos;s build something solid
        </h2>

        <p className="text-body-lg text-muted mt-3">
          Open to full-stack and backend engineering roles, or a quick
          walkthrough of TicketSupport. Send a note below or email me directly.
        </p>
      </div>

      <div className="border-t border-border mt-8" aria-hidden="true" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-stretch">
        <div className="lg:col-span-5 min-w-0 h-full rounded-[6px] border border-border-control bg-surface p-4 sm:p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-eyebrow text-muted">Direct Email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-base sm:text-lg font-mono font-semibold text-foreground hover:text-accent transition-colors break-all mt-2 inline-flex min-h-[44px] items-center rounded-[4px]"
            >
              {CONTACT_EMAIL}
            </a>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <CopyEmailButton email={CONTACT_EMAIL} />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={`Open mail client to email ${CONTACT_EMAIL}`}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-accent/70 bg-background px-3.5 py-2 text-xs font-mono font-medium text-foreground hover:border-accent hover:bg-accent/10 transition-colors"
              >
                <MailIcon className="size-4 shrink-0 text-accent" />
                <span>Open mail client</span>
              </a>
            </div>
          </div>

          <div className="border-t border-border pt-5">
            <p className="text-eyebrow text-muted">Links</p>
            <div className="mt-2.5 flex flex-wrap gap-3 text-small font-mono">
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
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-border-control bg-background px-3 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                  >
                    <SocialIcon className="size-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
                    <span>{s.label}</span>
                  </a>
                );
              })}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Resume / CV (opens in a new tab)"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-accent/70 bg-background px-3 py-2 text-xs font-medium text-foreground hover:border-accent hover:bg-accent/10 transition-colors"
              >
                <FileIcon className="size-4 shrink-0 text-accent" />
                <span>Resume / CV</span>
              </a>
            </div>
          </div>

          <div className="border-t border-border pt-5 grid grid-cols-2 gap-4 text-small">
            <div>
              <p className="text-eyebrow text-muted">Location</p>
              <p className="font-mono text-foreground mt-1.5">
                {aboutData.location} ({aboutData.timezone})
              </p>
            </div>
            <div>
              <p className="text-eyebrow text-muted">Response</p>
              <p className="font-mono text-foreground mt-1.5">
                Within 24 hours
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
