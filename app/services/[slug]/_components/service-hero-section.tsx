import Link from "next/link";
import type { Service } from "@/lib/services";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Eyebrow, Visual, Wrap } from "@/components/section";

export function ServiceHeroSection({ service: s }: { service: Service }) {
  return (
    <Wrap className="grid items-center gap-12 md:grid-cols-2">
      <FadeIn immediate>
        <Eyebrow>{s.title.toUpperCase()}</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          {s.headline}
        </h1>
        <p className="mt-6 text-lg text-mute">{s.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Start a Project</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/portfolio">View Our Work</Link>
          </Button>
        </div>
      </FadeIn>
      <FadeIn immediate delay={0.08} duration={0.6}>
        <Visual label={s.title} />
      </FadeIn>
    </Wrap>
  );
}
