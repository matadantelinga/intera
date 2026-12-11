import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";

const steps = [
  ["01", "Discover", "Understand the business, users, goals, and challenges."],
  ["02", "Define", "Translate insights into strategy and product direction."],
  ["03", "Design & Build", "Turn ideas into polished, reliable products."],
  ["04", "Launch & Grow", "Launch, learn, improve, and keep evolving."],
];

export function ProcessSection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>From idea to impact.</H>
      </FadeIn>
      <MotionStagger delay={0.06}>
        <ol className="mt-12 grid gap-8 border-l border-line pl-6 md:grid-cols-4 md:border-l-0 md:border-t md:pl-0 md:pt-8">
          {steps.map(([n, t, d]) => (
            <li key={n}>
              <MotionItem y={12}>
                <p className="text-sm text-brand">{n}</p>
                <h3 className="mt-1 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-mute">{d}</p>
              </MotionItem>
            </li>
          ))}
        </ol>
      </MotionStagger>
    </Wrap>
  );
}
