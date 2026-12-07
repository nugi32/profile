import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

/**
 * Editorial footer: oversized wordmark, nav, socials, domain, copyright,
 * and a back-to-top control.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-x pb-10 pt-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-3xl font-bold tracking-[0.08em] sm:text-4xl">
              NUGLAB<span className="text-accent">.</span>
            </p>
            <p className="mono-label mt-3">{site.domain.replace("https://", "")}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>

          <div className="flex gap-16 sm:gap-24">
            <nav aria-label="Footer">
              <p className="mono-label mb-4">Index</p>
              <ul className="space-y-2.5">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="mono-label mb-4">Elsewhere</p>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="hairline mt-12 flex items-center justify-between gap-4 pt-6">
          <p className="font-mono text-[11px] tracking-wide text-muted">
            © {year} NUGLAB — {site.operator}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp
              size={13}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
