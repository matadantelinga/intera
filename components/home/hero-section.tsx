import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <Wrap className="grid items-center gap-12 pb-12 md:grid-cols-2 md:pb-16">
      <FadeIn immediate>
        <Eyebrow>Design. Technology. Digital experiences.</Eyebrow>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Digital experiences built for what's next.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-mute">
          Intera helps businesses turn ideas into thoughtful digital products
          through design, technology, and strategy.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Start a Project</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/portfolio">Explore Our Work</Link>
          </Button>
        </div>
      </FadeIn>
      <FadeIn
        immediate
        delay={0.08}
        duration={0.6}
        className="flex items-center justify-center"
      >
        <Image
          src="/images/interahero.png"
          alt="Intera digital product design and development illustration"
          width={990}
          height={650}
          priority
          className="h-auto w-full object-contain"
        />
      </FadeIn>
    </Wrap>
  );
}
