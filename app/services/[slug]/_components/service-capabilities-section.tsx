import { H, Wrap } from "@/components/section";

export function ServiceCapabilitiesSection({
  capabilities,
}: {
  capabilities: string[];
}) {
  return (
    <Wrap className="pt-0">
      <H>Capabilities</H>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c) => (
          <li
            key={c}
            className="rounded-xl border border-line px-4 py-3 text-sm"
          >
            {c}
          </li>
        ))}
      </ul>
    </Wrap>
  );
}
