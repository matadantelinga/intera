import type { Project } from "@/lib/portfolio";
import { Eyebrow, Wrap } from "@/components/section";

export function ProjectApproachSection({
  approach,
}: {
  approach: Project["approach"];
}) {
  return (
    <Wrap className="pt-0">
      <Eyebrow>The approach</Eyebrow>
      <div className="grid gap-6 md:grid-cols-4">
        {approach.map((a) => (
          <div key={a.title}>
            <h3 className="font-semibold">{a.title}</h3>
            <p className="mt-1 text-sm text-mute">{a.description}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}
