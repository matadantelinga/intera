import { Visual, Wrap } from "@/components/section";

export function ProjectVisualSection({ title }: { title: string }) {
  return (
    <Wrap className="pt-0">
      <Visual label={title} />
    </Wrap>
  );
}
