import type { Service } from "@/lib/services";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";

export function ServiceProcessSection({
  process,
}: {
  process: Service["process"];
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>Our process</H>
      </FadeIn>
      <MotionStagger delay={0.06}>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.title}>
              <MotionItem y={12}>
                <p className="text-sm text-brand">0{i + 1}</p>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-mute">{p.description}</p>
              </MotionItem>
            </li>
          ))}
        </ol>
      </MotionStagger>
    </Wrap>
  );
}
