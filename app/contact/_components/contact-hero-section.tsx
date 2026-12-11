import { FadeIn } from "@/components/motion";
import { Eyebrow, Wrap } from "@/components/section";

export function ContactHeroSection() {
  return (
    <Wrap className="pb-0 md:pb-0">
      <FadeIn immediate>
        <Eyebrow>Contact</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          Let's build something together.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-mute">
          Have an idea, a project, or a challenge you'd like to discuss? Tell us
          a little about it and we'll get back to you.
        </p>
      </FadeIn>
    </Wrap>
  );
}
