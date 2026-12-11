import { MotionItem, MotionStagger } from "@/components/motion";
import { H, Wrap } from "@/components/section";
import Image from "next/image";

export function PeopleSection() {
  return (
    <Wrap className="pt-0 pb-12 md:pt-0 md:pb-16">
      <MotionStagger
        stagger={0.08}
        delay={0}
        className="grid items-center gap-12 md:grid-cols-2"
      >
        <MotionItem className="order-2 flex items-center justify-center md:order-1">
          <Image
            src="/images/about2.png"
            alt="Intera team collaborating around a shared product vision"
            width={922}
            height={430}
            className="h-auto w-full object-contain"
          />
        </MotionItem>
        <MotionItem className="order-1 md:order-2">
          <H>Built around people, design, and technology.</H>
          <p className="mt-4 max-w-2xl text-mute">
            Great digital products don't happen by accident. They come from
            understanding people, solving the right problems, and using
            technology thoughtfully — bringing together design, development,
            technology, strategy, and creativity.
          </p>
        </MotionItem>
      </MotionStagger>
    </Wrap>
  );
}
