import Link from "next/link";
import type { Project } from "@/lib/portfolio";
import { FadeIn, MotionItem, MotionStagger } from "@/components/motion";
import { Wrap } from "@/components/section";
import { ProjectCard } from "@/components/cards";
import { cn } from "@/lib/utils";

const cats = [
  "All",
  "UI / UX",
  "Web Development",
  "Mobile App",
  "IT Consulting",
  "Graphic Design",
];

export function PortfolioListSection({
  active,
  list,
}: {
  active: string;
  list: Project[];
}) {
  return (
    <Wrap className="pt-10 pb-12 md:pt-10 md:pb-16">
      <FadeIn immediate delay={0.08}>
        <nav aria-label="Filter" className="flex flex-wrap gap-2">
          {cats.map((x) => (
            <Link
              key={x}
              href={
                x === "All"
                  ? "/portfolio"
                  : `/portfolio?c=${encodeURIComponent(x)}`
              }
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm",
                x === active
                  ? "border-ink bg-ink text-white"
                  : "border-line text-mute hover:border-ink",
              )}
            >
              {x}
            </Link>
          ))}
        </nav>
      </FadeIn>
      <MotionStagger className="mt-12 grid gap-10 md:grid-cols-2">
        {list.map((p) => (
          <MotionItem key={p.slug}>
            <ProjectCard p={p} />
          </MotionItem>
        ))}
      </MotionStagger>
      {!list.length && (
        <p className="mt-10 text-mute">No projects in this category yet.</p>
      )}
    </Wrap>
  );
}
