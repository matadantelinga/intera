import type { Service } from "@/lib/services";
import { FadeIn } from "@/components/motion";
import { H, Wrap } from "@/components/section";

export function ServiceFaqSection({ faqs }: { faqs: Service["faqs"] }) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16 max-w-3xl">
      <FadeIn>
        <H>FAQ</H>
      </FadeIn>
      <FadeIn delay={0.08}>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.question} className="py-4">
              <summary className="cursor-pointer font-medium">
                {f.question}
              </summary>
              <p className="mt-2 text-sm text-mute">{f.answer}</p>
            </details>
          ))}
        </div>
      </FadeIn>
    </Wrap>
  );
}
