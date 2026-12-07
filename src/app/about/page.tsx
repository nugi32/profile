import type { Metadata } from "next";
import { site } from "@/data/site";
import { profile } from "@/data/profile";
import { Chip } from "@/components/ui/Chip";
import { PendingPanel } from "@/components/ui/PendingPanel";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nugi — Web3 Developer & Blockchain Engineer, founder of NUGLAB. Engineering philosophy, technical interests, and background.",
  alternates: { canonical: "/about" },
};

/** Editorial section shell with sequential numbering. */
function AboutSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="mt-16 md:mt-20">
        <div className="hairline pt-5">
          <p className="mono-label">
            <span className="text-accent">{index}&nbsp;—&nbsp;</span>
            {title}
          </p>
        </div>
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  );
}

/**
 * /about — complete personal profile. Sections with no real data
 * (experience, education, achievements) render nothing at all, and the
 * remaining sections renumber sequentially.
 */
export default function AboutPage() {
  const sections: { title: string; body: React.ReactNode }[] = [
    {
      title: "Introduction",
      body: (
        <>
          <div className="max-w-2xl space-y-5">
            {profile.intro.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {profile.identities.map((identity) => (
              <Chip key={identity}>{identity}</Chip>
            ))}
          </div>
        </>
      ),
    },
    {
      title: "Engineering Philosophy",
      body: (
        <div className="max-w-2xl space-y-5">
          {profile.philosophy.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      ),
    },
    {
      title: "Technical Interests",
      body: (
        <ul className="max-w-2xl space-y-3.5">
          {profile.interests.map((interest) => (
            <li key={interest} className="flex gap-4">
              <span className="shrink-0 pt-[0.55em] text-accent" aria-hidden>
                —
              </span>
              <span className="text-base leading-relaxed text-muted">{interest}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Skills & Technologies",
      body: (
        <>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((group) => (
              <div key={group.group}>
                <p className="mono-label">{group.group}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-muted sm:text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted/80">
            Skills reflect the tools used in real projects and experiments in
            the lab — not claimed proficiency levels.
          </p>
        </>
      ),
    },
    // Configurable sections — only rendered when real data exists.
    ...(profile.experience.length > 0
      ? [
          {
            title: "Experience",
            body: (
              <div className="max-w-3xl divide-y divide-line border-y border-line">
                {profile.experience.map((item) => (
                  <div
                    key={`${item.org}-${item.role}`}
                    className="grid gap-2 py-6 md:grid-cols-[200px_1fr] md:gap-8"
                  >
                    <p className="mono-label">{item.period}</p>
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-tight">
                        {item.role} · {item.org}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(profile.education.length > 0
      ? [
          {
            title: "Education",
            body: (
              <div className="max-w-3xl divide-y divide-line border-y border-line">
                {profile.education.map((item) => (
                  <div
                    key={`${item.institution}-${item.program}`}
                    className="grid gap-2 py-6 md:grid-cols-[200px_1fr] md:gap-8"
                  >
                    <p className="mono-label">{item.period}</p>
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-tight">
                        {item.program}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.institution}
                        {item.note ? ` — ${item.note}` : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(profile.achievements.length > 0
      ? [
          {
            title: "Achievements",
            body: (
              <ul className="max-w-2xl space-y-3.5">
                {profile.achievements.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="shrink-0 pt-[0.55em] text-accent" aria-hidden>
                      —
                    </span>
                    <span className="text-base leading-relaxed text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    {
      title: "Elsewhere",
      body: <SocialLinks />,
    },
  ];

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      {/* Header */}
      <header className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="mono-label">PROFILE — {site.operator.toUpperCase()}</p>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Nugi<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 font-display text-xl font-medium tracking-tight text-muted sm:text-2xl">
            {profile.headlineDescriptor} — founder of {site.name}
          </p>
        </div>
        <div className="lg:col-span-4">
          {profile.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element -- optional local portrait asset
            <img
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full max-w-xs rounded-[4px] border border-line object-cover"
            />
          ) : (
            <PendingPanel label="Portrait — Optional" className="max-w-xs">
              <span className="font-mono text-[10px] tracking-wide text-muted/50">
                Set via src/data/profile.ts → portrait
              </span>
            </PendingPanel>
          )}
        </div>
      </header>

      {/* Sections — sequential numbering over visible sections only */}
      {sections.map((section, i) => (
        <AboutSection
          key={section.title}
          index={String(i + 1).padStart(2, "0")}
          title={section.title}
        >
          {section.body}
        </AboutSection>
      ))}
    </main>
  );
}
