import type { Metadata } from "next";
import { site } from "@/data/site";
import { getCmsSocialLinks } from "@/lib/cms";
import { Pending } from "@/components/ui/Pending";
import { ArrowLink } from "@/components/ui/ArrowLink";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NUGLAB — collaboration on Web3 engineering, quantitative systems, and experimental software projects.",
  alternates: { canonical: "/contact" },
};

type ContactRow = {
  label: string;
  href: string | null;
  /** Render href as a mailto link. */
  mailto?: boolean;
};

/**
 * /contact — simple professional contact page.
 * A contact form is deliberately NOT included: it would be fake without a
 * configured backend. Direct channels only, once they are provided.
 */
export default async function ContactPage() {
  const socialLinks = await getCmsSocialLinks();
  const rows: ContactRow[] = socialLinks.map((social) => ({
    label: social.label,
    href: social.href,
    mailto: social.icon === "mail",
  }));

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      <div className="grid gap-16 lg:grid-cols-12">
        {/* Statement */}
        <div className="lg:col-span-7">
          <p className="mono-label">CONTACT — NUGLAB</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s engineer something{" "}
            <span className="text-outline">meaningful</span>
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.collaboration}
          </p>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted/80">
            Typical topics: Web3 and blockchain engineering, quantitative and
            algorithmic systems, software architecture, and research
            collaboration.
          </p>
        </div>

        {/* Channels */}
        <div className="lg:col-span-5">
          <div className="hairline pt-5">
            <p className="mono-label">Direct Channels</p>
          </div>
          <div className="mt-2 divide-y divide-line">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-5"
              >
                <span className="mono-label">{row.label}</span>
                {row.href ? (
                  row.mailto ? (
                    <a
                      href={
                        row.href.startsWith("mailto:")
                          ? row.href
                          : `mailto:${row.href}`
                      }
                      className="font-mono text-sm tracking-wide text-ink transition-colors hover:text-accent"
                    >
                      {row.href.replace(/^mailto:/, "")}
                    </a>
                  ) : (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm tracking-wide text-ink transition-colors hover:text-accent"
                    >
                      {row.href.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  )
                ) : (
                  <Pending label={row.label} />
                )}
              </div>
            ))}
          </div>

          <p className="mono-label mt-8">Prefer browsing first?</p>
          <div className="mt-3 flex flex-col gap-2.5">
            <ArrowLink href="/work">Look through the work</ArrowLink>

          </div>
        </div>
      </div>
    </main>
  );
}
