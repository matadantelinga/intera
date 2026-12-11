import type { Project } from "@/lib/portfolio";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";
import { ProjectCard } from "@/components/cards";

export function ServiceRelatedWorkSection({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>Related work</H>
      </FadeIn>
      <MotionStagger className="mt-10 grid gap-10 md:grid-cols-2">
        {projects.map((p) => (
          <MotionItem key={p.slug}>
            <ProjectCard p={p} />
          </MotionItem>
        ))}
      </MotionStagger>
    </Wrap>
  );
}
