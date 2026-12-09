"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Factory,
  Layers,
  MapPin,
} from "lucide-react";

import { FirstFoldHero } from "@/components/about/AboutFirstFold";

export interface JourneyMilestone {
  year: string;
  event: string;
  image: { src: string; alt: string };
}

export interface JourneyEvolutionPillar {
  title: string;
  description: string;
  image: string;
  alt: string;
}

interface OurJourneyClientProps {
  fontClassName: string;
  milestones: JourneyMilestone[];
  evolutionPillars: JourneyEvolutionPillar[];
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedCounter({
  target,
  suffix = "",
  label,
  icon,
}: {
  target: number | null;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target === null || reducedMotion) return;

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reducedMotion]);

  const displayCount = reducedMotion && target !== null ? target : count;

  return (
    <div ref={ref} className="oj-stat-card">
      <span className="oj-stat-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="oj-stat-copy">
        <dd className="oj-stat-value">
          {target !== null ? `${displayCount}${suffix}` : suffix}
        </dd>
        <dt className="oj-stat-label">{label}</dt>
      </div>
    </div>
  );
}

function MilestoneRow({
  item,
  index,
  onRegisterRef,
  onEnterView,
}: {
  item: JourneyMilestone;
  index: number;
  onRegisterRef: (index: number, el: HTMLLIElement | null) => void;
  onEnterView: (index: number) => void;
}) {
  const rowRef = useRef<HTMLLIElement>(null);
  const inView = useInView(rowRef, { amount: 0.45 });
  const reducedMotion = useReducedMotion();
  const isImageLeft = index % 2 === 0;

  useEffect(() => {
    if (inView) {
      onEnterView(index);
    }
  }, [inView, index, onEnterView]);

  const setRefs = (el: HTMLLIElement | null) => {
    (rowRef as React.MutableRefObject<HTMLLIElement | null>).current = el;
    onRegisterRef(index, el);
  };

  const mediaBlock = (
    <motion.div
      className="oj-milestone-media"
      initial={reducedMotion ? false : { opacity: 0, x: isImageLeft ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes="(max-width: 768px) 100vw, 42vw"
        className="oj-cover-img"
      />
    </motion.div>
  );

  const textBlock = (
    <motion.div
      className="oj-milestone-copy"
      initial={reducedMotion ? false : { opacity: 0, x: isImageLeft ? 28 : -28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
    >
      <time className="oj-milestone-year">{item.year}</time>
      <p className="oj-milestone-event">{item.event}</p>
    </motion.div>
  );

  return (
    <li
      ref={setRefs}
      className={`oj-milestone-row${isImageLeft ? " is-image-left" : " is-image-right"}${
        inView ? " is-active" : ""
      }`}
    >
      <div className="oj-milestone-col oj-milestone-col--left">
        {isImageLeft ? mediaBlock : textBlock}
      </div>

      <div className="oj-milestone-axis" aria-hidden="true">
        <span className={`oj-milestone-dot${inView ? " is-active" : ""}`} />
      </div>

      <div className="oj-milestone-col oj-milestone-col--right">
        {isImageLeft ? textBlock : mediaBlock}
      </div>
    </li>
  );
}

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Journey", href: "/about/our-journey" },
];

export function OurJourneyClient({
  fontClassName,
  milestones,
  evolutionPillars,
}: OurJourneyClientProps) {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], ["0%", "14%"]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 78%"],
  });
  const lineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  const registerMilestoneRef = (index: number, el: HTMLLIElement | null) => {
    milestoneRefs.current[index] = el;
  };

  const scrollToMilestone = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, targetIdx));
    const el = milestoneRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      setActiveMilestone(clamped);
    }
  };

  const evolutionIcons = [
    <Layers key="layers" size={18} strokeWidth={1.8} />,
    <Factory key="factory" size={18} strokeWidth={1.8} />,
    <Award key="award" size={18} strokeWidth={1.8} />,
  ];

  return (
    <article className={`our-journey-page ${fontClassName}`}>
      {/* Hero with subtle parallax & staggered entrance */}
      <div ref={heroRef} className="oj-hero-wrap">
        <FirstFoldHero as="header" className="oj-hero" defaultOffset={121}>
          <motion.div
            className="oj-hero-media"
            style={reducedMotion ? undefined : { y: heroParallaxY }}
            aria-hidden="true"
          >
            <Image
              src="/img/products/home-hero-packaging.jpg"
              alt="Prem Industries manufacturing floor and corrugation production line"
              fill
              priority
              sizes="100vw"
              className="oj-hero-img"
            />
          </motion.div>
          <div className="oj-hero-scrim" aria-hidden="true" />
          <div className="oj-hero-accent-bar" aria-hidden="true" />

          <div className="oj-shell oj-hero-content">
            <motion.nav
              aria-label="Breadcrumb"
              className="oj-breadcrumb"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <ol>
                {breadcrumbItems.map((crumb, index) => {
                  const isLast = index === breadcrumbItems.length - 1;
                  return (
                    <li key={crumb.label} className="oj-breadcrumb-item">
                      {isLast ? (
                        <span aria-current="page">{crumb.label}</span>
                      ) : (
                        <>
                          <Link href={crumb.href}>{crumb.label}</Link>
                          <span className="oj-breadcrumb-sep" aria-hidden="true">
                            ›
                          </span>
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </motion.nav>

            <motion.h1
              className="oj-hero-heading"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
            >
              Our <em>Journey</em>
            </motion.h1>

            <motion.p
              className="oj-hero-subtitle"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16, ease: EASE_OUT }}
            >
              From a pioneering corrugation setup to a diversified manufacturing group, Prem
              Industries has grown through innovation, quality and long-term partnerships since
              1977.
            </motion.p>

            <motion.div
              className="oj-hero-facts"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: EASE_OUT }}
            >
              <div className="oj-hero-fact">
                <span className="oj-hero-fact-kicker">Established</span>
                <strong className="oj-hero-fact-value">1977</strong>
              </div>
              <div className="oj-hero-fact-divider" aria-hidden="true" />
              <div className="oj-hero-fact">
                <span className="oj-hero-fact-copy">
                  50+ Years of
                  <br />
                  Manufacturing Excellence
                </span>
              </div>
            </motion.div>
          </div>
        </FirstFoldHero>
      </div>

      {/* A Legacy of Growth + Angled Media + Animated Stats */}
      <section className="oj-legacy" aria-labelledby="oj-legacy-title">
        <div className="oj-shell">
          <div className="oj-legacy-grid">
            <motion.div
              className="oj-legacy-copy"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <div className="oj-eyebrow">
                <span className="oj-eyebrow-rule" aria-hidden="true" />
                <span>ABOUT OUR JOURNEY</span>
              </div>
              <h2 id="oj-legacy-title" className="oj-section-heading">
                A Legacy of Growth
              </h2>
              <p>
                Prem Industries India Limited has evolved from a single corrugation setup into a
                diversified manufacturing group with capabilities across packaging and sheet metal.
                Over the decades, we have consistently invested in technology, expanded our
                infrastructure and built long-term partnerships with leading brands, driven by a
                commitment to quality, reliability and customer success.
              </p>
              <a href="#oj-milestones" className="oj-outline-btn">
                <span>Read Our Story</span>
                <ArrowDown size={15} />
              </a>
            </motion.div>

            <motion.div
              className="oj-legacy-media"
              initial={reducedMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <Image
                src="/sheetmetal/best.jpg"
                alt="Aerial view of Prem Industries manufacturing unit"
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                className="oj-cover-img"
              />
            </motion.div>
          </div>

          <dl className="oj-stats-bar" aria-label="Company scale highlights">
            <AnimatedCounter
              target={50}
              suffix="+ Years"
              label="of Manufacturing Experience"
              icon={<Award size={20} strokeWidth={1.7} />}
            />
            <AnimatedCounter
              target={4}
              label="Manufacturing Units"
              icon={<Factory size={20} strokeWidth={1.7} />}
            />
            <AnimatedCounter
              target={3}
              label="Industrial Locations"
              icon={<MapPin size={20} strokeWidth={1.7} />}
            />
            <AnimatedCounter
              target={null}
              suffix="Integrated"
              label="Packaging & Metal Solutions"
              icon={<Layers size={20} strokeWidth={1.7} />}
            />
          </dl>
        </div>
      </section>

      {/* Milestones That Shaped Us (Progressive Vertical Timeline) */}
      <section className="oj-milestones" id="oj-milestones" aria-labelledby="oj-milestones-title">
        <div className="oj-shell">
          <div className="oj-milestones-head">
            <div>
              <div className="oj-eyebrow">
                <span className="oj-eyebrow-rule" aria-hidden="true" />
                <span>OUR MILESTONES</span>
              </div>
              <h2 id="oj-milestones-title" className="oj-section-heading">
                Milestones That Shaped Us
              </h2>
            </div>

            <div className="oj-milestones-nav" aria-label="Navigate milestones">
              <button
                type="button"
                className="oj-circle-btn"
                onClick={() => scrollToMilestone(activeMilestone - 1)}
                aria-label="Previous milestone"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                className="oj-circle-btn oj-circle-btn--next"
                onClick={() => scrollToMilestone(activeMilestone + 1)}
                aria-label="Next milestone"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div ref={timelineRef} className="oj-timeline-wrap">
            <div className="oj-timeline-track" aria-hidden="true">
              <motion.div
                className="oj-timeline-progress"
                style={reducedMotion ? { scaleY: 1 } : { scaleY: lineScaleY }}
              />
            </div>

            <ol className="oj-milestone-list">
              {milestones.map((item, index) => (
                <MilestoneRow
                  key={item.year}
                  item={item}
                  index={index}
                  onRegisterRef={registerMilestoneRef}
                  onEnterView={setActiveMilestone}
                />
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* How We Evolved */}
      <section className="oj-evolved" aria-labelledby="oj-evolved-title">
        <div className="oj-shell">
          <div className="oj-section-head">
            <div className="oj-eyebrow">
              <span className="oj-eyebrow-rule" aria-hidden="true" />
              <span>OUR EVOLUTION</span>
            </div>
            <h2 id="oj-evolved-title" className="oj-section-heading">
              How We Evolved
            </h2>
          </div>

          <div className="oj-evolved-grid">
            {evolutionPillars.map((pillar, index) => (
              <motion.article
                key={pillar.title}
                className="oj-evolved-card"
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1, ease: EASE_OUT }}
              >
                <div className="oj-evolved-media">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="oj-cover-img"
                  />
                </div>
                <div className="oj-evolved-body">
                  <span className="oj-evolved-icon" aria-hidden="true">
                    {evolutionIcons[index % evolutionIcons.length]}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Our Manufacturing Footprint CTA */}
      <section className="oj-cta" aria-labelledby="oj-cta-title">
        <div className="oj-cta-bg" aria-hidden="true">
          <Image
            src="/sheetmetal/best.jpg"
            alt=""
            fill
            sizes="100vw"
            className="oj-cover-img"
          />
          <span className="oj-cta-scrim" />
        </div>
        <div className="oj-shell oj-cta-inner">
          <div className="oj-cta-copy">
            <span className="oj-cta-bar" aria-hidden="true" />
            <div>
              <h2 id="oj-cta-title">
                Explore Our
                <br />
                Manufacturing Footprint
              </h2>
              <p>
                Our facilities across Ghaziabad, Greater Noida and Dadri are equipped with advanced
                technology to deliver quality at scale.
              </p>
            </div>
          </div>
          <Link href="/locations" className="oj-cta-button">
            <span>View Our Units</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </article>
  );
}
