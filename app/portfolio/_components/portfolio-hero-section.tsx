import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function PortfolioHeroSection() {
  return (
    <Wrap className="pb-0 md:pb-0">
      <FadeIn immediate>
        <Eyebrow>Portfolio</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          Our work
        </h1>
        <p className="mt-6 max-w-xl text-lg text-mute">
          A selection of digital experiences, products, and brands we've helped
          bring to life.
        </p>
      </FadeIn>
    </Wrap>
  );
}
