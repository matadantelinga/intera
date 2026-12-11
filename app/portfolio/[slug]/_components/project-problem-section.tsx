import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function ProjectProblemSection({ problem }: { problem: string }) {
  return (
    <Wrap className="pt-0">
      <FadeIn>
        <Eyebrow>The problem</Eyebrow>
        <p className="max-w-2xl text-xl">{problem}</p>
      </FadeIn>
    </Wrap>
  );
}
