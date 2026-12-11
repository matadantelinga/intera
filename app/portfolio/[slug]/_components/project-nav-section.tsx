import Link from "next/link";
import { Wrap } from "@/components/section";

export function ProjectNavSection({
  prevSlug,
  nextSlug,
}: {
  prevSlug: string;
  nextSlug: string;
}) {
  return (
    <Wrap className="flex justify-between pt-0 text-sm font-medium">
      <Link href={`/portfolio/${prevSlug}`}>← Previous Project</Link>
      <Link href={`/portfolio/${nextSlug}`}>Next Project →</Link>
    </Wrap>
  );
}
