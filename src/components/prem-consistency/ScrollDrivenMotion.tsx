"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

import {
  ConsistencyArrow,
  ConsistencyFigure,
} from "@/components/prem-consistency/ConsistencyPrimitives";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 36,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollScrubHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 60%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ opacity, y, position: "relative" }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollParallaxFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export interface InfraTechMachine {
  title: string;
  src: string;
  alt: string;
  specs: string[];
}

function InfraTechCardRow({
  machine,
  index,
}: {
  machine: InfraTechMachine;
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      id={`infra-machine-${index + 1}`}
      className="infra-tech-card"
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
    >
      <div className="infra-tech-media">
        <ConsistencyFigure src={machine.src} alt={machine.alt} />
        <div className="infra-tech-scrim" aria-hidden="true" />
        <div className="infra-tech-body">
          <h3>{machine.title}</h3>
          <ul className="infra-tech-specs">
            {machine.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
          <Link
            className="infra-tech-link"
            href="/machinery"
            aria-label={`View machinery details for ${machine.title}`}
          >
            <span className="infra-tech-link-text">View Machinery</span>
            <span className="infra-tech-arrow" aria-hidden="true">
              <ConsistencyArrow />
            </span>
            <span className="infra-tech-arrow-hover" aria-hidden="true">
              <ConsistencyArrow />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function InfraTechStickyShowcase({
  machines,
}: {
  machines: InfraTechMachine[];
}) {
  return (
    <section
      className="infra-tech-section"
      aria-labelledby="infra-tech-title"
    >
      <div className="pc-shell">
        <div className="infra-tech-grid">
          <aside className="infra-tech-left">
            <div className="infra-tech-sticky">
              <h2 id="infra-tech-title">
                Production <span>technology</span>
              </h2>
              <p>
                Equipment specifications from the packaging catalogue. These are
                published machine specifications, not live output or current
                capacity claims.
              </p>
              <Link className="infra-tech-cta-link" href="/machinery">
                <span className="infra-tech-cta-text">Explore Machinery</span>
                <span className="infra-tech-arrow" aria-hidden="true">
                  <ConsistencyArrow />
                </span>
                <span className="infra-tech-arrow-hover" aria-hidden="true">
                  <ConsistencyArrow />
                </span>
              </Link>
            </div>
          </aside>

          <div className="infra-tech-right">
            {machines.map((machine, index) => (
              <InfraTechCardRow
                key={machine.title}
                machine={machine}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
