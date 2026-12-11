import type { Service } from "@/lib/services";
import { H, Wrap } from "@/components/section";

export function ServiceFaqSection({ faqs }: { faqs: Service["faqs"] }) {
  return (
    <Wrap className="pt-0 max-w-3xl">
      <H>FAQ</H>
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
    </Wrap>
  );
}
