import type { Metadata } from "next";
import { CTA } from "@/components/section";
import { AboutHeroSection } from "./_components/about-hero-section";
import { BeliefsSection } from "./_components/beliefs-section";
import { CapabilitiesSection } from "./_components/capabilities-section";
import { PeopleSection } from "./_components/people-section";

export const metadata: Metadata = {
  title: "About Intera — Design, Technology & Digital Experiences",
};

export default function About() {
  return (
    <>
      <AboutHeroSection />
      <PeopleSection />
      <BeliefsSection />
      <CapabilitiesSection />
      <CTA title="Let's build something meaningful." />
    </>
  );
}
