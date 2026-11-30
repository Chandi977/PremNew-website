/**
 * Reusable animation utilities for Prem Industries website.
 * These are designed as small, focused helpers that can be composed
 * into page components without converting entire pages to client components.
 *
 * Preference order: CSS transitions > Framer Motion > GSAP > Intersection Observer
 * Engines: Never animate the same element using multiple animation engines.
 */

import React from "react";

import { motionTokens } from "./motion-tokens";

// Create typed variants for consistent usage across the app
export const revealVariants = {
  up: (customDuration?: number, customDelay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
    transition: {
      duration: customDuration || motionTokens.duration.content / 1000,
      delay: customDelay,
      ease: motionTokens.easing.standard,
    },
  }),

  left: (customDuration?: number, customDelay = 0) => ({
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
    transition: {
      duration: customDuration || motionTokens.duration.content / 1000,
      delay: customDelay,
      ease: motionTokens.easing.standard,
    },
  }),

  right: (customDuration?: number, customDelay = 0) => ({
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0 },
    transition: {
      duration: customDuration || motionTokens.duration.content / 1000,
      delay: customDelay,
      ease: motionTokens.easing.standard,
    },
  }),

  fade: (customDuration?: number, customDelay = 0) => ({
    hidden: { opacity: 0 },
    show: { opacity: 1 },
    transition: {
      duration: customDuration || motionTokens.duration.fast / 1000,
      delay: customDelay,
      ease: motionTokens.easing.standard,
    },
  }),

  // Stagger container for groups of elements
  staggerContainer: (customDelay = 0) => ({
    hidden: {},
    show: {
      transition: {
        staggerChildren: motionTokens.delay.stagger / 1000,
        delayChildren: customDelay,
        ease: motionTokens.easing.easeInOut,
      },
    },
  }),

  // Horizontal mask reveal variant
  maskReveal: (customDuration = motionTokens.duration.image / 1000) => ({
    hidden: { clipPath: "inset(100% 0 0 0)", opacity: 0 },
    show: {
      clipPath: "inset(0 0 0 0)",
      opacity: 1,
      transition: {
        duration: customDuration,
        ease: motionTokens.easing.standard,
      },
    },
  }),

  // Diagonal reveal inspired by brand geometry
  diagonal: (customDuration = motionTokens.duration.standard / 1000, angle = 45) => ({
    hidden: {
      opacity: 0,
      transform: `rotate(${angle}deg) translateY(20px)`,
    },
    show: {
      opacity: 1,
      transform: `rotate(${angle}deg) translateY(0)`,
      transition: {
        duration: customDuration,
        ease: motionTokens.easing.standard,
      },
    },
  }),

  // Image hover zoom
  hoverZoom: {
    whileHover: {
      scale: motionTokens.distance.hoverScale,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        // No bouncing - use gentle ease
        duration: motionTokens.duration.fast / 1000,
      },
    },
  },

  // Page transition variants
  pageEnter: {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: motionTokens.duration.fast / 1000,
        ease: motionTokens.easing.standard,
      },
    },
  },

  pageExit: {
    hidden: { opacity: 1, y: 0 },
    show: {
      opacity: 0,
      y: -20,
      transition: {
        duration: motionTokens.duration.fast / 1000,
        ease: motionTokens.easing.standard,
      },
    },
  },

  // CTA button minimal movement
  ctaButton: {
    hidden: { y: 4, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 30,
        duration: motionTokens.duration.micro / 1000,
      },
    },
  },

  // Navbar underline animation
  navUnderline: {
    hidden: { width: 0, opacity: 0 },
    show: {
      width: "100%",
      opacity: 1,
      transition: {
        duration: motionTokens.duration.fast / 1000,
        ease: motionTokens.easing.easeOut,
      },
    },
  },

  // Dropdown transition
  dropdown: {
    hidden: { opacity: 0, y: -10 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: motionTokens.duration.fast / 1000,
        ease: motionTokens.easing.standard,
      },
    },
  },

  // Mega menu stagger
  megaMenuItem: {
    hidden: { opacity: 0, x: -20, y: 0 },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        type: "tween",
        duration: motionTokens.duration.standard / 1000,
        delay: motionTokens.delay.stagger / 1000,
        ease: motionTokens.easing.standard,
      },
    },
  },
};

export type RevealVariants = typeof revealVariants;

// Intersection Observer-based reveal (lightweight, no animation engine)
export function useIntersectionObserver(
  ref: React.RefObject<HTMLElement>,
  { once = true, amount = 0.2 } = {}
) {
  const [isVisible, setIsVisible] = React.useState(false);

  if (typeof window === "undefined") return { isVisible, ref };

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        }
      },
      { threshold: amount } as IntersectionObserverInit
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, once, amount]);

  return { isVisible, ref };
}

// Reduced motion check
export const prefersReducedMotion = {
  current: typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false,
};

// Animate on mount only if motion is not reduced
export function useReduceMotionEffect(
  shouldAnimate: boolean,
  reducedMotion: boolean
): boolean {
  return shouldAnimate && !reducedMotion;
}