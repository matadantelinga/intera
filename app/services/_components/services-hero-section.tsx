import { Eyebrow, Wrap } from "@/components/section";

export function ServicesHeroSection() {
  return (
    <Wrap>
      <Eyebrow>Services</Eyebrow>
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        How we can help
      </h1>
      <p className="mt-6 max-w-xl text-lg text-mute">
        From first idea to final product, Intera brings design, technology,
        and strategy together to solve real business problems.
      </p>
    </Wrap>
  );
}
