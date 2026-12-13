/**
 * Reveal — Viewport-triggered entrance animations.
 * Lightweight Intersection Observer-based component that applies
 * entrance animations when elements enter the viewport.
 *
 * Usage:
 *  <Reveal> {children} </Reveal>
 *  <Reveal variant="up" delay={0.2}> {children} </Reveal>
 *  <Reveal once={false}> {children} </Reveal> — animates on every scroll cycle
 *
 * Fallback: If JavaScript is disabled or animation is reduced,
 * children render immediately without entrance delays.
 */

import React from "react";
import { motion } from "framer-motion";
import { useIntersectionObserver, prefersReducedMotion, revealVariants } from "@/components/motion/animation-utils";
import { motionTokens } from "@/components/motion/motion-tokens";
import { useReduceMotionEffect } from "@/components/motion/animation-utils";

interface RevealProps {
  /** Animation variant: up, left, right, fade, maskReveal, diagonal */
  variant?: "up" | "left" | "right" | "fade" | "maskReveal" | "diagonal";
  /** Override default duration in ms */
  duration?: number;
  /** Override default delay in ms */
  delay?: number;
  /** Once per page mount (true) or every scroll cycle (false) */
  once?: boolean;
  /** Add optional custom className */
  className?: string;
  /** Optional style overrides */
  style?: any;
  /** Children to animate */
  children?: React.ReactNode;
}

const ReducedMotionWrapper = ({
  children,
  ...props
}: { children?: React.ReactNode; [key: string]: any }) => {
  // If reduced motion is preferred, render children immediately
  if (prefersReducedMotion.current) {
    return <>{children}</>;
  }
  return null;
};

ReducedMotionWrapper.displayName = "ReducedMotionWrapper";

export function Reveal({
  variant = "up",
  duration,
  delay = 0,
  once = true,
  className,
  style,
  children,
}: RevealProps) {
  // Use the appropriate variant
  const variantFn = (revealVariants[variant as keyof typeof revealVariants] as
    | ((customDuration?: number, customDelay?: number) => any)
    | any
)(duration, delay);

  // Apply duration/delay overrides if provided
  const transition = {
    ...variantFn.transition,
    duration: duration ? duration / 1000 : variantFn.transition.duration,
    delay: delay / 1000,
  };

  const isReduced = prefersReducedMotion.current;
  const shouldAnimate = useReduceMotionEffect(!isReduced, isReduced);

  // For reduced motion, we still need to render children but without animation
  if (isReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      transition={{
        ...transition,
        duration: duration ? duration / 1000 : 0.6,
        delay: delay / 1000,
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
