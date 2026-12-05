"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SectionReveal({
  children,
  className = undefined,
  style = undefined,
  delay = 0,
  y = 24,
  duration = 0.6,
  once = true,
  amount = 0.14,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <section className={className} style={style}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
      viewport={{ once, amount }}
    >
      {children}
    </motion.section>
  );
}
