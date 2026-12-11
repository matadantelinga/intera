import type { Project } from "@/lib/portfolio";
import { H, Wrap } from "@/components/section";
import { ProjectCard } from "@/components/cards";

export function ServiceRelatedWorkSection({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <Wrap className="pt-0">
      <H>Related work</H>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </Wrap>
  );
}
