import { ProjectCard } from "@/components/cards";
import { Eyebrow, H, Wrap } from "@/components/section";
import { projects } from "@/lib/portfolio";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function WorkSection() {
  return (
    <Wrap className="pt-0">
      <Eyebrow>Work</Eyebrow>
      <H>Selected work</H>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
      <Link
        href="/portfolio"
        className="mt-10 inline-flex items-center gap-1 font-medium text-brand"
      >
        View All Work <ArrowRight size={16} />
      </Link>
    </Wrap>
  );
}
