import { FadeIn } from "@/components/motion";
import { Visual, Wrap } from "@/components/section";

export function ProjectVisualSection({ title }: { title: string }) {
  return (
    <Wrap className="pt-0">
      <FadeIn immediate delay={0.08} duration={0.6}>
        <Visual label={title} />
      </FadeIn>
    </Wrap>
  );
}
