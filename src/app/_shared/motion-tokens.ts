/**
 * Centralised motion design tokens for Prem Industries website.
 * All animation values follow the premium industrial manufacturing aesthetic:
 * restrained, professional, performance-optimised.
 *
 * Reference established enterprise websites: Tata Steel, Reliance Industries,
 * JSW, Siemens, ABB, Bosch — clean, cinematic, controlled motion.
 */

export const motionTokens = {
  // Duration scales
  duration: {
    micro: 180,     // Micro interaction
    fast: 250,      // Fast transition
    standard: 350,  // Standard transition
    content: 600,   // Content reveal
    image: 800,     // Image reveal
    hero: 1100,     // Hero transition
    slow: 1500,     // Slow transition
  },

  // Delay scales
  delay: {
    stagger: 90,    // Stagger delay between children
    base: 0,        // Base delay
    item: 90,       // Individual item delay
  },

  // Distance values
  distance: {
    standard: 20,   // Standard reveal distance
    reduced: 8,     // Mobile reduced reveal
    hoverScale: 1.04, // Hover image scale
  },

  // Easing — cubic-bezier values matching enterprise-grade design
  easing: {
    standard: [0.22, 1, 0.36, 1],   // Standard industrial easing
    easeOut: [0.0, 0, 0.2, 1],       // Ease-out for reveals
    easeInOut: [0.445, 0.05, 0.55, 0.95], // Smooth ease-in-out
    micro: [0.4, 0, 0.2, 1],          // Quick micro-interactions
  },

  // Breakpoints for animation adjustments
  breakpoint: {
    mobile: 640,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
};

export type MotionTokens = typeof motionTokens;

export default motionTokens;