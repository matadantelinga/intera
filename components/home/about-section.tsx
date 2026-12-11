import { FadeIn } from "@/components/motion";
import { Eyebrow, H, Wrap } from "@/components/section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function AboutSection() {
  return (
    <Wrap className="pt-12 pb-12 md:pt-16 md:pb-16">
      <FadeIn>
        <Eyebrow>About</Eyebrow>
        <H>Technology meets creativity.</H>
        <p className="mt-4 max-w-2xl text-mute">
          Intera brings together design, development, and technology to help
          businesses create digital experiences that make a difference.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-flex items-center gap-1 font-medium text-brand"
        >
          More About Intera <ArrowRight size={16} />
        </Link>
      </FadeIn>
    </Wrap>
  );
}
