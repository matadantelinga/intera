import { AboutSection } from "@/components/home/about-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhySection } from "@/components/home/why-section";
import { WorkSection } from "@/components/home/work-section";
import { CTA } from "@/components/section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhySection />
      <WorkSection />
      <ProcessSection />
      <CTA />
    </>
  );
}
