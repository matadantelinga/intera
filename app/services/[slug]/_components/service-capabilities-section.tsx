import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";

export function ServiceCapabilitiesSection({
  capabilities,
}: {
  capabilities: string[];
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>Capabilities</H>
      </FadeIn>
      <MotionStagger delay={0.06}>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c} className="flex">
              <MotionItem
                y={10}
                className="w-full rounded-xl border border-line px-4 py-3 text-sm"
              >
                {c}
              </MotionItem>
            </li>
          ))}
        </ul>
      </MotionStagger>
    </Wrap>
  );
}
