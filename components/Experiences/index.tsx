import { experiencesData } from "@/portfolio/utils/constants";
import TimelineEntry from "./components/timeline-entry";

const ENTRY_DELAY_MS = 70;

export default function Experiences({
  className = "",
}: {
  className?: string;
}) {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className={`container-page py-16 md:py-24 ${className}`}
    >
      <div className="max-w-3xl">
        <p className="text-eyebrow text-muted">Experience</p>

        <h2
          id="experiences-heading"
          className="text-display-lg text-foreground mt-3"
        >
          Engineering background
        </h2>

        <p className="text-body text-muted mt-3">
          Hands-on roles across IT support, municipal web delivery, and
          full-stack product engineering.
        </p>
      </div>

      <div className="border-t border-border mt-8" aria-hidden="true" />

      <ol className="list-none p-0 divide-y divide-border mt-6 max-w-4xl">
        {experiencesData.map((experience, i) => {
          const delayMs = i * ENTRY_DELAY_MS;
          return (
            <TimelineEntry
              key={`${experience.workInfo.title}-${experience.workInfo.startDate ?? ""}`}
              experience={experience}
              delayMs={delayMs}
            />
          );
        })}
      </ol>
    </section>
  );
}
