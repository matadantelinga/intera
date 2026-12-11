import type { Project } from "@/lib/portfolio";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Eyebrow, Shot, Visual, Wrap } from "@/components/section";

export function ProjectSolutionsSection({
  title,
  solutions,
  gallery,
}: {
  title: string;
  solutions: Project["solutions"];
  gallery?: string[];
}) {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <FadeIn>
        <Eyebrow>Solutions we offer</Eyebrow>
        <div className="max-w-full space-y-2 text-lg text-mute">
          {solutions.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
      </FadeIn>
      {gallery ? (
        <MotionStagger className="mt-10 grid gap-5 md:grid-cols-2">
          {gallery.map((src, i) => (
            <MotionItem key={src}>
              <Shot src={src} alt={`${title} gallery ${i + 1}`} />
            </MotionItem>
          ))}
        </MotionStagger>
      ) : (
        <MotionStagger className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <MotionItem key={n}>
              <Visual label={`${title} gallery ${n}`} />
            </MotionItem>
          ))}
        </MotionStagger>
      )}
    </Wrap>
  );
}
