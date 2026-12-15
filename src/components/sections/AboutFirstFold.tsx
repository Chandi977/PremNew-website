"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

interface FirstFoldHeroProps {
  as?: "header" | "section" | "div";
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  defaultOffset?: number;
  children: ReactNode;
}

/**
 * Shared first-fold hero wrapper for About Us pages.
 * Dynamically measures the actual offset above the hero (header + utility bar + breadcrumb)
 * and sets `--pm-hero-offset` so `navbar + breadcrumb + hero = 100dvh`.
 */
export function FirstFoldHero({
  as = "header",
  className,
  id,
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
  defaultOffset = 196,
  children,
}: FirstFoldHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState<number>(defaultOffset);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateOffset = () => {
      const rect = el.getBoundingClientRect();
      const docTop = Math.round(rect.top + window.scrollY);
      if (docTop >= 0 && docTop < window.innerHeight) {
        setOffset((prev) => (prev === docTop ? prev : docTop));
      }
    };

    updateOffset();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateOffset)
        : null;

    const header = document.querySelector(".industify_fn_header");
    const mobileHeader = document.querySelector(".industify_fn_mobilemenu_wrap");
    if (ro) {
      if (header) ro.observe(header);
      if (mobileHeader) ro.observe(mobileHeader);
      if (el.previousElementSibling) ro.observe(el.previousElementSibling);
    }

    window.addEventListener("resize", updateOffset, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateOffset);
    };
  }, []);

  const style = {
    "--pm-hero-offset": `${offset}px`,
  } as CSSProperties;

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={className}
      style={style}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
    >
      {children}
    </Tag>
  );
}

/**
 * Shared restrained scroll-reveal wrapper aligned with Prem motionTokens
 * (cubic-bezier(0.22, 1, 0.36, 1), 600ms, respects prefers-reduced-motion).
 */
export function AboutSectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
