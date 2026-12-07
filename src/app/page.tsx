import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
//import { ResearchSection } from "@/components/sections/ResearchSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { getProjects } from "@/data/projects";
import { getCmsSocialLinks } from "@/lib/cms";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Homepage — a composed editorial journey:
 * 001 Hero → 02 Selected Works → 03 Areas of Exploration →
 * 04 About Nugi → 05 Contact.
 */
export default async function HomePage() {
  const [projects, socialLinks] = await Promise.all([
    getProjects(),
    getCmsSocialLinks(),
  ]);

  return (
    <>
      <Hero />
      <SelectedWorks projects={projects} />
      <ExpertiseSection />
      {/* <ResearchSection /> */}
      <AboutSection />
      <ContactSection socialLinks={socialLinks} />
    </>
  );
}
