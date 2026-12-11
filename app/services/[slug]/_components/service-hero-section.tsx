import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/lib/services";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Eyebrow, Visual, Wrap } from "@/components/section";

const images: Record<string, { src: string; width: number; height: number }> = {
  "ui-ux-design": {
    src: "/images/services/service-uiux.png",
    width: 1462,
    height: 868,
  },
  "web-development": {
    src: "/images/services/service-code.png",
    width: 1482,
    height: 881,
  },
  "mobile-app-development": {
    src: "/images/services/service-mobile.png",
    width: 1470,
    height: 914,
  },
  "it-consultant": {
    src: "/images/services/service-it.png",
    width: 1800,
    height: 780,
  },
  "graphic-design": {
    src: "/images/services/service-design.png",
    width: 1152,
    height: 864,
  },
  "cctv-installation": {
    src: "/images/services/service-cctv.png",
    width: 1152,
    height: 864,
  },
};

export function ServiceHeroSection({ service: s }: { service: Service }) {
  const img = images[s.slug];
  return (
    <Wrap className="grid items-center gap-12 pb-12 md:grid-cols-2 md:pb-16">
      <FadeIn immediate>
        <Eyebrow>{s.title.toUpperCase()}</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          {s.headline}
        </h1>
        <p className="mt-6 text-lg text-mute">{s.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Start a Project</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/portfolio">View Our Work</Link>
          </Button>
        </div>
      </FadeIn>
      <FadeIn
        immediate
        delay={0.08}
        duration={0.6}
        className="flex items-center justify-center"
      >
        {img ? (
          <Image
            src={img.src}
            alt={`${s.title} illustration`}
            width={img.width}
            height={img.height}
            priority
            className="h-auto w-full object-contain"
          />
        ) : (
          <Visual label={s.title} />
        )}
      </FadeIn>
    </Wrap>
  );
}
