import type { Project } from "@/lib/portfolio";
import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function ProjectHeroSection({ project: p }: { project: Project }) {
  return (
    <Wrap className="pb-12 md:pb-16">
      <FadeIn immediate>
        <Eyebrow>{p.category}</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          {p.title}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-mute">{p.description}</p>
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          <div>
            <dt className="text-mute">Client</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt className="text-mute">Year</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt className="text-mute">Services</dt>
            <dd>{p.services.join(" · ")}</dd>
          </div>
        </dl>
      </FadeIn>
    </Wrap>
  );
}
