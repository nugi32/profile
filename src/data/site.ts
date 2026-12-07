import type { SocialLink } from "./types";

/**
 * Global site configuration.
 *
 * PLACEHOLDER POLICY: contact details and social URLs are `null` until real
 * values are provided. The UI renders clearly identifiable "pending"
 * placeholders — never invented links or addresses.
 * See PLACEHOLDERS.md at the repository root for the full list.
 */
export const site = {
  name: "NUGLAB",
  domain: "https://nuglab.my.id",
  tagline: "Ideas into systems. Experiments into engineering.",
  /** Brand statement (v2.0 positioning). */
  statement:
    "An independent space for building software, exploring emerging technologies, and developing experimental systems.",
  role: "Independent Technology Practice",
  operator: "Nugi",
  /** Short operator descriptor shown in About contexts. */
  operatorDescriptor: "Web3 Developer & Blockchain Engineer",
  description:
    "NUGLAB is an independent technology practice by Nugi — an independent space for building software, exploring emerging technologies, and developing experimental systems.",

  nav: [
    { label: "Work", href: "/work" },
    { label: "Research", href: "/research" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** Primary contact email. Null until provided. */
  email: null as string | null,

  socials: [
    { label: "Email", href: null, icon: "mail" },
    { label: "GitHub", href: null, icon: "github" },
    { label: "LinkedIn", href: null, icon: "linkedin" },
  ] as SocialLink[],

  /** Collaboration note shown on the contact page. */
  collaboration:
    "Open to collaboration on Web3 and blockchain engineering, quantitative and algorithmic systems, and experimental software projects. If you have an interesting problem or an idea worth engineering, get in touch.",
} as const;
