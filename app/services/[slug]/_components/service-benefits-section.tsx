import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";

export function ServiceBenefitsSection({ benefits }: { benefits: string[] }) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>What you get</H>
      </FadeIn>
      <MotionStagger delay={0.06}>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b} className="flex">
              <MotionItem
                y={10}
                className="w-full rounded-xl bg-wash px-5 py-4 text-sm"
              >
                {b}
              </MotionItem>
            </li>
          ))}
        </ul>
      </MotionStagger>
    </Wrap>
  );
}
