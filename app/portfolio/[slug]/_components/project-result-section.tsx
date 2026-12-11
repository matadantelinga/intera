import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Eyebrow, Visual, Wrap } from "@/components/section";

export function ProjectResultSection({
  title,
  result,
}: {
  title: string;
  result: string;
}) {
  return (
    <Wrap className="pt-0">
      <FadeIn>
        <Eyebrow>The result</Eyebrow>
        <p className="max-w-2xl text-xl">{result}</p>
      </FadeIn>
      <MotionStagger className="mt-10 grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <MotionItem key={n}>
            <Visual label={`${title} gallery ${n}`} />
          </MotionItem>
        ))}
      </MotionStagger>
    </Wrap>
  );
}
