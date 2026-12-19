/**
 * Global site configuration.
 *
 * Site metadata and editorial copy. Contact details and social links are
 * managed by the CMS rather than stored here.
 * See PLACEHOLDERS.md at the repository root for the full list.
 */
export const site = {
  name: "NUGLAB",
  domain: "https://www.nuglab.my.id",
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
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** Collaboration note shown on the contact page. */
  collaboration:
    "Open to collaboration on Web3 and blockchain engineering, quantitative and algorithmic systems, and experimental software projects. If you have an interesting problem or an idea worth engineering, get in touch.",
} as const;
