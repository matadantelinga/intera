import { FadeIn } from "@/components/motion";
import { Shot, Visual, Wrap } from "@/components/section";

export function ProjectVisualSection({
  title,
  cover,
}: {
  title: string;
  cover?: string;
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn immediate delay={0.08} duration={0.6}>
        {cover ? (
          <Shot
            src={cover}
            alt={`${title} website on desktop and mobile`}
            className="aspect-video"
            priority
          />
        ) : (
          <Visual label={title} />
        )}
      </FadeIn>
    </Wrap>
  );
}
