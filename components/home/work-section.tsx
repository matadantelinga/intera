import { ProjectCard } from "@/components/cards";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Eyebrow, H, Wrap } from "@/components/section";
import { projects } from "@/lib/portfolio";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function WorkSection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <Eyebrow>Work</Eyebrow>
        <H>Selected work</H>
      </FadeIn>
      <MotionStagger className="mt-12 grid gap-10 md:grid-cols-2">
        {projects.map((p) => (
          <MotionItem key={p.slug}>
            <ProjectCard p={p} />
          </MotionItem>
        ))}
      </MotionStagger>
      <FadeIn delay={0.08}>
        <Link
          href="/portfolio"
          className="mt-10 inline-flex items-center gap-1 font-medium text-brand"
        >
          View All Work <ArrowRight size={16} />
        </Link>
      </FadeIn>
    </Wrap>
  );
}
