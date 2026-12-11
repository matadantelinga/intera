import type { Metadata } from "next";
import { CTA } from "@/components/section";
import { ServicesHeroSection } from "./_components/services-hero-section";
import { ServicesListSection } from "./_components/services-list-section";

export const metadata: Metadata = {
  title: "Intera Services — Design, Development & Technology",
};

export default function Services() {
  return (
    <>
      <ServicesHeroSection />
      <ServicesListSection />
      <CTA />
    </>
  );
}
