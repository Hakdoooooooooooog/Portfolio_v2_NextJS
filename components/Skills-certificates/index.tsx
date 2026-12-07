import {
  CertificatesData,
  FEATURED_CREDENTIAL_IDS,
  aboutData,
  skillCategories,
} from "@/portfolio/utils/constants";
import type { TCertificate } from "@/portfolio/utils/types";
import SkillCategory from "./components/skill-category";
import CredentialsList from "./components/credentials-list";

export function AboutAndStackColumn({
  className = "",
}: {
  className?: string;
}) {
  return (
    <section
      id="skills"
      aria-labelledby="about-stack-heading"
      className={`container-page py-16 md:py-24 ${className}`}
    >
      <div className="max-w-3xl">
        <p className="text-eyebrow text-muted">About &amp; Stack</p>

        <h2
          id="about-stack-heading"
          className="text-display-lg text-foreground mt-3"
        >
          How I build &amp; what I&apos;m exploring
        </h2>

        <p className="text-body text-muted mt-3">
          Practical full-stack engineering shaped by hands-on IT operations.
        </p>
      </div>

      <div className="border-t border-border mt-8" aria-hidden="true" />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 min-w-0 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {aboutData.narrative.map((paragraph, idx) => (
              <p key={idx} className="text-body text-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-[6px] border border-border-control bg-surface p-5">
            <h3 className="text-eyebrow text-muted">Currently</h3>

            <dl className="mt-3 divide-y divide-border">
              {aboutData.currently.map((item) => (
                <div key={item.label} className="py-2.5 first:pt-0 last:pb-0">
                  <dt className="text-xs font-mono font-semibold uppercase tracking-wider text-accent">
                    {item.label}
                  </dt>
                  <dd className="text-small text-foreground mt-0.5 leading-relaxed">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <h3 className="text-eyebrow text-muted">Technical Stack</h3>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <SkillCategory
                key={category.label}
                label={category.label}
                skills={category.skills}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function splitCredentials(certificates: readonly TCertificate[]): {
  topCredentials: TCertificate[];
  moreCredentials: TCertificate[];
} {
  const byId = new Map(certificates.map((c) => [c.id, c]));
  const topCredentials = FEATURED_CREDENTIAL_IDS.map((id) => byId.get(id)).filter(
    (c): c is TCertificate => Boolean(c),
  );
  const featuredSet = new Set(FEATURED_CREDENTIAL_IDS);
  const moreCredentials = certificates
    .filter((c) => !featuredSet.has(c.id))
    .sort(
      (a, b) =>
        new Date(b.metadata?.date ?? 0).getTime() -
        new Date(a.metadata?.date ?? 0).getTime(),
    );

  return { topCredentials, moreCredentials };
}

export function CredentialsBand() {
  const { topCredentials, moreCredentials } = splitCredentials(CertificatesData);
  const totalCount = topCredentials.length + moreCredentials.length;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="container-page py-16 md:py-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <p className="text-eyebrow text-muted">Verification</p>
          <h2 id="credentials-heading" className="text-heading text-foreground mt-2">
            Skills &amp; credentials
          </h2>
        </div>
        <p className="text-xs font-mono text-muted">
          Top {topCredentials.length} highlighted · {totalCount} verified records
        </p>
      </div>

      <CredentialsList
        topCredentials={topCredentials}
        moreCredentials={moreCredentials}
        totalCount={totalCount}
      />
    </section>
  );
}

export default AboutAndStackColumn;
