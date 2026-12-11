import type { Metadata } from "next";
import { ContactHeroSection } from "./_components/contact-hero-section";
import { ContactDetailsSection } from "./_components/contact-details-section";

export const metadata: Metadata = {
  title: "Contact Intera — Let's Build Something Together",
};

export default function Contact() {
  return (
    <>
      <ContactHeroSection />
      <ContactDetailsSection />
    </>
  );
}
