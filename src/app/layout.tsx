import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

// Display / body / technical mono typography.
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "NUGLAB — Independent Technology Practice",
    template: "%s — NUGLAB",
  },
  description: site.description,
  keywords: [
    "NUGLAB",
    "Nugi",
    "Web3 developer",
    "blockchain engineer",
    "quantitative research",
    "software engineering",
    "independent technology practice",
  ],
  authors: [{ name: site.operator, url: site.domain }],
  creator: site.operator,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.domain,
    title: "NUGLAB — Independent Technology Practice",
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: "NUGLAB — Independent Technology Practice",
    description: site.description,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  robots: { index: true, follow: true },
};

/** Minimal JSON-LD: WebSite + the person behind the lab. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      url: site.domain,
      description: site.description,
    },
    {
      "@type": "Person",
      name: site.operator,
      url: site.domain,
      description: site.operatorDescriptor,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body id="top" className="font-sans antialiased">
        {/* Fixed editorial backdrop: grid, vignette, noise */}
        <div className="backdrop-grid" aria-hidden />
        <div className="backdrop-vignette" aria-hidden />
        <div className="backdrop-noise" aria-hidden />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
