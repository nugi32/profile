import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Homepage — a composed editorial journey:
 * 001 Hero → 02 Selected Works → 03 Areas of Exploration →
 * 04 Research & Experiments → 05 About Nugi → 06 Contact.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWorks />
      <ExpertiseSection />
      <ResearchSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
