import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";

const beliefs = [
  [
    "Design should have purpose",
    "Beautiful interfaces should also solve real problems.",
  ],
  [
    "Technology should enable",
    "It should make businesses more capable, not more complicated.",
  ],
  [
    "Collaboration creates better products",
    "The best outcomes happen when clients and teams work together.",
  ],
  [
    "Keep improving",
    "Digital products should evolve with users and businesses.",
  ],
];

export function BeliefsSection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>What we believe</H>
      </FadeIn>
      <MotionStagger className="mt-10 grid gap-5 md:grid-cols-2">
        {beliefs.map(([t, d]) => (
          <MotionItem key={t} className="flex">
            <div className="w-full rounded-2xl border border-line p-7">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-mute">{d}</p>
            </div>
          </MotionItem>
        ))}
      </MotionStagger>
    </Wrap>
  );
}
