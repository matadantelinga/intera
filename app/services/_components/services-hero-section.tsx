import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";
import Image from "next/image";

export function ServicesHeroSection() {
  return (
    <Wrap className="grid items-center gap-12 pb-12 md:grid-cols-2 md:pb-16">
      <FadeIn immediate>
        <Eyebrow>Services</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          How we can help
        </h1>
        <p className="mt-6 max-w-xl text-lg text-mute">
          From first idea to final product, Intera brings design, technology,
          and strategy together to solve real business problems.
        </p>
      </FadeIn>
      <FadeIn
        immediate
        delay={0.08}
        duration={0.6}
        className="flex items-center justify-center"
      >
        <Image
          src="/images/contact.png"
          alt="Person planning a digital project with ideas, charts, and a checklist"
          width={678}
          height={603}
          priority
          className="h-auto w-full max-w-md object-contain"
        />
      </FadeIn>
    </Wrap>
  );
}
