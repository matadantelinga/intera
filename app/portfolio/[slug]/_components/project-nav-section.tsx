import Link from "next/link";
import { FadeIn } from "@/components/motion";
import { Wrap } from "@/components/section";

export function ProjectNavSection({
  prevSlug,
  nextSlug,
}: {
  prevSlug: string;
  nextSlug: string;
}) {
  return (
    <Wrap className="pt-0 pb-12 text-sm font-medium md:pt-0 md:pb-16">
      <FadeIn className="flex justify-between">
        <Link href={`/portfolio/${prevSlug}`}>← Previous Project</Link>
        <Link href={`/portfolio/${nextSlug}`}>Next Project →</Link>
      </FadeIn>
    </Wrap>
  );
}
