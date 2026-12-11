"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  MotionConfig,
  motion,
  useInView,
  type Variants,
} from "motion/react-sync";

/** Smooth deceleration curve: crisp start, gentle settle (ease-out). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const INSTANT = { duration: 0 } as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealPhase = "visible" | "hidden" | "revealed";

/**
 * SSR-safe scroll reveal:
 * - Starts "visible" during SSR and initial hydration so elements can never
 *   get stuck at opacity 0 on cached/soft reloads or slow hydration.
 * - Before first client paint (useLayoutEffect), hides only elements that are
 *   genuinely below the current viewport, then reveals them with ease-out once
 *   they enter (or approach) the viewport.
 */
function useScrollReveal(
  ref: React.RefObject<HTMLDivElement | null>,
  immediate: boolean,
): RevealPhase {
  const [phase, setPhase] = useState<RevealPhase>("visible");
  const inView = useInView(ref, {
    once: true,
    amount: "some",
    margin: "0px 0px 40px 0px",
  });

  useIsomorphicLayoutEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top > window.innerHeight) {
      setPhase("hidden");
    }
  }, [immediate, ref]);

  useEffect(() => {
    if (phase !== "hidden") return;

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      if (inView || el.getBoundingClientRect().top <= window.innerHeight + 40) {
        setPhase("revealed");
      }
    };

    checkPosition();
    const rafId = requestAnimationFrame(checkPosition);
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("load", checkPosition);
    window.addEventListener("pageshow", checkPosition);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("load", checkPosition);
      window.removeEventListener("pageshow", checkPosition);
    };
  }, [phase, inView, ref]);

  return phase;
}

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  /** Set true for above-the-fold hero content that animates immediately on page load. */
  immediate?: boolean;
};

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.55,
  y = 16,
  immediate = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useScrollReveal(ref, immediate);

  const hidden = useMemo(() => ({ opacity: 0, y }), [y]);
  const visible = useMemo(() => ({ opacity: 1, y: 0 }), []);
  const transition = useMemo(
    () => (phase === "hidden" ? INSTANT : { duration, delay, ease: EASE_OUT }),
    [phase, duration, delay],
  );

  if (immediate) {
    return (
      <motion.div
        className={className ? `enter-up ${className}` : "enter-up"}
        style={{
          animationDuration: `${duration}s`,
          ...(delay ? { animationDelay: `${delay}s` } : {}),
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={phase === "hidden" ? hidden : visible}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type MotionStaggerProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
};

export function MotionStagger({
  children,
  className,
  stagger = 0.05,
  delay = 0.05,
  immediate = false,
}: MotionStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useScrollReveal(ref, immediate);

  const variants = useMemo<Variants>(
    () => ({
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger,
          delayChildren: delay,
        },
      },
    }),
    [stagger, delay],
  );

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial={false}
      animate={phase === "hidden" ? "hidden" : "visible"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type MotionItemProps = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
};

export function MotionItem({
  children,
  className,
  y = 14,
  duration = 0.45,
}: MotionItemProps) {
  const variants = useMemo<Variants>(
    () => ({
      hidden: { opacity: 0, y, transition: INSTANT },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration,
          ease: EASE_OUT,
        },
      },
    }),
    [y, duration],
  );

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
