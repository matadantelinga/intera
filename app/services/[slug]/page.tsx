import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getService } from "@/lib/services";
import { getProject } from "@/lib/portfolio";
import { CTA } from "@/components/section";
import { ServiceHeroSection } from "./_components/service-hero-section";
import { ServiceCapabilitiesSection } from "./_components/service-capabilities-section";
import { ServiceProcessSection } from "./_components/service-process-section";
import { ServiceBenefitsSection } from "./_components/service-benefits-section";
import { ServiceRelatedWorkSection } from "./_components/service-related-work-section";
import { ServiceFaqSection } from "./_components/service-faq-section";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getService((await params).slug);
  return s
    ? {
        title: `${s.title} — Intera`,
        description: s.short,
        openGraph: { title: s.title, description: s.short },
      }
    : {};
}
export default async function Page({ params }: P) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const rel = s.relatedProjects.map(getProject).filter(Boolean) as NonNullable<
    ReturnType<typeof getProject>
  >[];
  return (
    <>
      <ServiceHeroSection service={s} />
      <ServiceCapabilitiesSection capabilities={s.capabilities} />
      <ServiceProcessSection process={s.process} />
      <ServiceBenefitsSection benefits={s.benefits} />
      {rel.length > 0 && <ServiceRelatedWorkSection projects={rel} />}
      <ServiceFaqSection faqs={s.faqs} />
      <CTA
        title="Ready to move your project forward?"
        text="Let's talk about your goals, challenges, and what you want to build."
      />
    </>
  );
}
