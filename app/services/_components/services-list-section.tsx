import Link from "next/link";
import { services } from "@/lib/services";
import { Wrap } from "@/components/section";

export function ServicesListSection() {
  return (
    <Wrap className="pt-0">
      {services.map((s, i) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="grid gap-4 border-t border-line py-10 hover:bg-wash md:grid-cols-[80px_1fr_1fr]"
        >
          <span className="text-brand">0{i + 1}</span>
          <div>
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className="mt-2 text-mute">{s.short}</p>
          </div>
          <p className="text-sm text-mute">{s.capabilities.join(" · ")}</p>
        </Link>
      ))}
    </Wrap>
  );
}
