"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Scroll-scrubbed heading opacity (0 -> 1) matching the Sustainability page. */
export function HomeTitleReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "start 60%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={ref}
      className="pm-home-reveal pm-home-title-reveal"
      style={reduced ? { position: "relative" } : { opacity, position: "relative" }}
    >
      {children}
    </motion.div>
  );
}

/** Bidirectional subtitle/copy reveal (y: 72 -> 0) matching the Sustainability page. */
export function HomeSubtitleReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={["pm-home-reveal", "pm-home-subtitle-reveal", className]
        .filter(Boolean)
        .join(" ")}
      initial={reduced ? false : { opacity: 0, y: 72 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={reduced
        ? { duration: 0 }
        : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered column/card reveal (y: 110 -> 0) matching the Sustainability page. */
export function HomeColumnReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={["pm-home-reveal", "pm-home-column-reveal", className]
        .filter(Boolean)
        .join(" ")}
      initial={reduced ? false : { opacity: 0, y: 110 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={reduced
        ? { duration: 0 }
        : { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
