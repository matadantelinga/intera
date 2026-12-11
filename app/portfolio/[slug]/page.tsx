import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "@/lib/portfolio";
import { CTA } from "@/components/section";
import { ProjectHeroSection } from "./_components/project-hero-section";
import { ProjectVisualSection } from "./_components/project-visual-section";
import { ProjectProblemSection } from "./_components/project-problem-section";
import { ProjectApproachSection } from "./_components/project-approach-section";
import { ProjectResultSection } from "./_components/project-result-section";
import { ProjectNavSection } from "./_components/project-nav-section";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p
    ? { title: `${p.title} — Intera Portfolio`, description: p.description }
    : {};
}
export default async function Page({ params }: P) {
  const slug = (await params).slug;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const prev = projects[(i + projects.length - 1) % projects.length],
    next = projects[(i + 1) % projects.length];
  return (
    <>
      <ProjectHeroSection project={p} />
      <ProjectVisualSection title={p.title} />
      <ProjectProblemSection problem={p.problem} />
      <ProjectApproachSection approach={p.approach} />
      <ProjectResultSection title={p.title} result={p.result} />
      <ProjectNavSection prevSlug={prev.slug} nextSlug={next.slug} />
      <CTA title="Have a project like this?" text="Let's talk." />
    </>
  );
}
