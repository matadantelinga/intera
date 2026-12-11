import type { Service } from "@/lib/services";
import { H, Wrap } from "@/components/section";

export function ServiceProcessSection({
  process,
}: {
  process: Service["process"];
}) {
  return (
    <Wrap className="pt-0">
      <H>Our process</H>
      <ol className="mt-10 grid gap-8 md:grid-cols-4">
        {process.map((p, i) => (
          <li key={p.title}>
            <p className="text-sm text-brand">0{i + 1}</p>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-mute">{p.description}</p>
          </li>
        ))}
      </ol>
    </Wrap>
  );
}
