import { FadeIn } from "@/components/motion";
import { H, Wrap } from "@/components/section";

const why = [
  [
    "Design with purpose",
    "Beautiful interfaces should also solve real problems.",
  ],
  ["Technology that scales", "Modern technology and thoughtful architecture."],
  ["One connected team", "Design, development, and technology work together."],
  ["Business-focused thinking", "We focus on outcomes, not just deliverables."],
];

export function WhySection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>More than a service provider. A digital partner.</H>
      </FadeIn>
      <FadeIn delay={0.08}>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {why.map(([t, d]) => (
            <div key={t} className="bg-white p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-mute">{d}</p>
            </div>
          ))}
        </div>
      </FadeIn>
    </Wrap>
  );
}
