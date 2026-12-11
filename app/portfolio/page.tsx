import type { Metadata } from "next";
import { projects } from "@/lib/portfolio";
import { PortfolioHeroSection } from "./_components/portfolio-hero-section";
import { PortfolioListSection } from "./_components/portfolio-list-section";

export const metadata: Metadata = {
  title: "Intera Portfolio — Selected Digital Work",
};

export default async function Portfolio({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}) {
  const c = (await searchParams).c ?? "All";
  const list =
    c === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category === c ||
            p.services.some((s) => s.startsWith(c.split(" ")[0])),
        );
  return (
    <>
      <PortfolioHeroSection />
      <PortfolioListSection active={c} list={list} />
    </>
  );
}
