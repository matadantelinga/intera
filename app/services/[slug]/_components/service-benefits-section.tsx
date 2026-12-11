import { H, Wrap } from "@/components/section";

export function ServiceBenefitsSection({ benefits }: { benefits: string[] }) {
  return (
    <Wrap className="pt-0">
      <H>What you get</H>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <li key={b} className="rounded-xl bg-wash px-5 py-4 text-sm">
            {b}
          </li>
        ))}
      </ul>
    </Wrap>
  );
}
