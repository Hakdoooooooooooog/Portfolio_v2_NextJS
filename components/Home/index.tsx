import Image from "next/image";
import { RESUME_URL, aboutData } from "@/portfolio/utils/constants";
import ContactBlock from "./components/contact-block";
import {
  ArrowDownIcon,
  FileIcon,
} from "@/portfolio/components/icons";

export default function HomeSection() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="container-page pt-8 pb-16 sm:pt-10 md:pt-14 md:pb-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
        <div className="md:col-span-8 order-last md:order-first min-w-0 max-w-4xl">
          <p className="text-sm font-mono font-medium text-accent">
            {aboutData.name}
          </p>

          <h1
            id="hero-heading"
            className="text-display-xl mt-3 text-foreground"
          >
            {aboutData.headline.split(/(full-stack)/i).map((part, i) =>
              part.toLowerCase() === "full-stack" ? (
                <span key={i} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h1>

          <p className="text-body-lg text-muted mt-5 md:mt-6 leading-relaxed max-w-3xl">
            {aboutData.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7 md:mt-8">
            <a
              href="#projects"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-accent text-accent-foreground rounded-md px-4 py-2.5 text-small font-medium transition-colors hover:bg-accent/90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>View Selected Work</span>
              <ArrowDownIcon className="size-4 shrink-0 transition-transform motion-reduce:transition-none group-hover:translate-y-0.5" />
            </a>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume / CV (opens in a new tab)"
              className="group inline-flex min-h-[44px] items-center gap-2 border border-accent/70 bg-surface text-foreground rounded-md px-4 py-2.5 text-small font-medium transition-colors hover:border-accent hover:bg-accent/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <FileIcon className="size-4 shrink-0 text-accent" />
              <span>Resume / CV</span>
            </a>
          </div>

          <p className="text-xs font-mono text-muted mt-8 md:mt-10 pt-5 md:pt-6 border-t border-border flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {aboutData.stack.map((item, i) => (
              <span key={item} className="inline-flex items-center">
                <span>{item}</span>
                {i < aboutData.stack.length - 1 ? (
                  <span className="ml-2.5 text-muted" aria-hidden="true">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </p>
        </div>

        <div className="md:col-span-4 order-first md:order-last min-w-0 flex flex-col items-center md:items-end">
          <div className="relative w-40 sm:w-48 md:w-full max-w-[260px] aspect-[4/5] rounded-md overflow-hidden border border-border-control bg-surface">
            <Image
              priority
              unoptimized
              src={aboutData.profileImage.src}
              alt={aboutData.profileImage.alt}
              fill
              sizes="(max-width: 640px) 192px, 260px"
              className="object-cover object-center"
            />
          </div>
          <p className="text-xs font-mono text-muted mt-3 text-center md:text-right">
            {aboutData.location} · {aboutData.timezone}
          </p>
          <ContactBlock className="mt-1.5" />
        </div>
      </div>
    </section>
  );
}
