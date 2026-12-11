import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Eyebrow, H, Wrap } from "@/components/section";
import { services } from "@/lib/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServicesSection() {
  return (
    <Wrap className="bg-wash max-w-none pt-12 pb-12 md:pt-16 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <Eyebrow>Services</Eyebrow>
          <H>What we do</H>
          <p className="mt-4 max-w-2xl text-mute">
            From strategy and design to development, we help businesses create
            digital experiences that are useful, scalable, and built to perform.
          </p>
        </FadeIn>
        <MotionStagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <MotionItem key={s.slug} className="flex">
              <Link
                href={`/services/${s.slug}`}
                className="w-full rounded-2xl border border-line bg-white p-7 transition-shadow hover:shadow-md"
              >
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-mute">{s.short}</p>
                <p className="mt-4 text-xs text-mute">
                  {s.capabilities.slice(0, 4).join(" · ")}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand">
                  Explore {s.title} <ArrowRight size={14} />
                </span>
              </Link>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </Wrap>
  );
}
