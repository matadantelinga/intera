import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";
import { services } from "@/lib/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CapabilitiesSection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <H>Capabilities</H>
      </FadeIn>
      <MotionStagger delay={0.06}>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {services.map((s) => (
            <li key={s.slug}>
              <MotionItem y={10}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-brand"
                >
                  <span>{s.title}</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </MotionItem>
            </li>
          ))}
        </ul>
      </MotionStagger>
    </Wrap>
  );
}
