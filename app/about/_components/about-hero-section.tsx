import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";
import Image from "next/image";

export function AboutHeroSection() {
  return (
    <Wrap className="grid items-center gap-12 pb-12 md:grid-cols-2 md:pb-16">
      <FadeIn immediate>
        <Eyebrow>About</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          We turn ideas into digital experiences.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-mute">
          Intera is a digital agency combining design, technology, and creative
          thinking to help businesses build better digital experiences.
        </p>
      </FadeIn>
      <FadeIn
        immediate
        delay={0.08}
        duration={0.6}
        className="flex items-center justify-center"
      >
        <Image
          src="/images/about1.png"
          alt="Designer and developer crafting digital products at Intera"
          width={418}
          height={356}
          priority
          className="h-auto w-full max-w-md object-contain"
        />
      </FadeIn>
    </Wrap>
  );
}
