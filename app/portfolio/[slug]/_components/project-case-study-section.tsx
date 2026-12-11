import type { Project } from "@/lib/portfolio";
import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function ProjectCaseStudySection({
  caseStudy,
}: {
  caseStudy: Project["caseStudy"];
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <Eyebrow>Case study</Eyebrow>
        <h2 className="max-w-full text-2xl font-semibold tracking-tight md:text-3xl">
          {caseStudy.title}
        </h2>
        {caseStudy.paragraphs.map((p) => (
          <p key={p} className="mt-4 max-w-full text-lg text-mute">
            {p}
          </p>
        ))}
      </FadeIn>
    </Wrap>
  );
}
