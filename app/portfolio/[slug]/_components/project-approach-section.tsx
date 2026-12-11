import type { Project } from "@/lib/portfolio";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function ProjectApproachSection({
  approach,
}: {
  approach: Project["approach"];
}) {
  return (
    <Wrap className="pt-0">
      <FadeIn>
        <Eyebrow>The approach</Eyebrow>
      </FadeIn>
      <MotionStagger className="grid gap-6 md:grid-cols-4">
        {approach.map((a) => (
          <MotionItem key={a.title}>
            <h3 className="font-semibold">{a.title}</h3>
            <p className="mt-1 text-sm text-mute">{a.description}</p>
          </MotionItem>
        ))}
      </MotionStagger>
    </Wrap>
  );
}
