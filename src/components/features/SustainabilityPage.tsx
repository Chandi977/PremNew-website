"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

import "@/styles/components/sustainability.css";

interface SustainabilityPageProps {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
}

const SLIDE_DURATION_MS = 11000;

const heroSlides = [
  {
    id: "slide-1",
    image: "/sustainability/banner-desktop-1.webp",
    alt: "Solar energy and clean manufacturing power",
    title: "400MW Solar Plant Installed",
  },
  {
    id: "slide-2",
    image: "/sustainability/banner-desktop-2.webp",
    alt: "Zero water discharge and circular water management",
    title: "Zero Water Discharge",
  },
  {
    id: "slide-3",
    image: "/sustainability/banner-desktop-3.webp",
    alt: "Plastic recycling and Extended Producer Responsibility",
    title: "Plastic Recycling & EPR",
  },
];

const storySections = [
  {
    id: "green-initiative",
    heading: "400MW Solar Plant Installed",
    intro:
      "We generate clean and renewable energy to power our manufacturing operations — with 400MW currently installed and planning to scale to 500MW by 2030.",
    image: "/sustainability/tab-1-1.webp",
    imageAlt: "Clean solar power generation and renewable energy",
    subheading: "Scaling Clean Energy to 500MW by 2030",
    body: "With 400MW of solar power capacity installed across our operations, Prem Industries is planning to expand to 500MW by 2030. By powering our manufacturing lines with renewable electricity, we steadily reduce our operational carbon footprint.",
    reverse: true,
    tone: "evenbg",
  },
  {
    id: "zero-water-discharge",
    heading: "Zero Water Discharge",
    intro:
      "All our facilities eliminate all liquid waste by employing pretreatment, filtration, evaporation, and crystallization.",
    image: "/sustainability/tab-2-1.webp",
    imageAlt: "Zero water discharge and closed-loop water recovery",
    subheading: "Pretreatment, Filtration, Evaporation & Crystallization",
    body: "Every manufacturing facility operates a closed-loop liquid waste elimination system combining pretreatment, filtration, evaporation, and crystallization — ensuring zero liquid discharge and responsible water stewardship across all units.",
    reverse: false,
    tone: "oddbg",
  },
  {
    id: "roadmap",
    heading: "Plastic Recycling & Extended Producer Responsibility",
    intro:
      "We have a dedicated plastic recycling unit to reduce waste and minimize our carbon footprint, paired with Extended Producer Responsibility validated under Central Pollution Control Board guidelines.",
    image: "/sustainability/tab-3-1.webp",
    imageAlt: "Plastic recycling unit and CPCB-validated EPR accountability",
    subheading: "Dedicated Plastic Recycling Unit & CPCB-Validated EPR",
    body: "Our dedicated plastic recycling unit recovers and reprocesses waste to reduce landfill dependency and lower emissions. Validated under Central Pollution Control Board (CPCB) guidelines, our Extended Producer Responsibility (EPR) framework ensures transparent product lifecycle accountability — supported by FSC, Sedex, BRCS Packaging Materials, GMP, cGMP, ISO 22000:2018, ISO 14001:2015, and ISO 9001:2015 standards.",
    reverse: true,
    tone: "evenbg",
  },
];

function TitleAnimation({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) return <div>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SubTitleAnimation({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ColumnAnimationSingle({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SustainabilityView({ title }: SustainabilityPageProps) {
  const reduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [baseSlideIndex, setBaseSlideIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isNavLocked, setIsNavLocked] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [thumbHidden, setThumbHidden] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [fromRect, setFromRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const bannerRef = useRef<HTMLElement>(null);
  const thumbRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const elapsedRef = useRef(0);
  const navLockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
    };
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeSlide || isNavLocked) return;

      const bannerEl = bannerRef.current;
      const thumbEl = thumbRefs.current[targetIndex];

      if (!reduced && bannerEl && thumbEl) {
        const bannerBox = bannerEl.getBoundingClientRect();
        const thumbBox = thumbEl.getBoundingClientRect();
        setFromRect({
          top: thumbBox.top - bannerBox.top,
          left: thumbBox.left - bannerBox.left,
          width: thumbBox.width,
          height: thumbBox.height,
        });
      } else {
        setFromRect(null);
      }

      setBaseSlideIndex(activeSlide);
      setActiveSlide(targetIndex);
      elapsedRef.current = 0;
      setProgressPct(0);
      setThumbHidden(false);

      if (!reduced) {
        setIsNavLocked(true);
        if (navLockTimerRef.current !== null) {
          window.clearTimeout(navLockTimerRef.current);
        }
        navLockTimerRef.current = window.setTimeout(() => {
          setIsNavLocked(false);
          navLockTimerRef.current = null;
        }, 900);
      }
    },
    [activeSlide, isNavLocked, reduced],
  );

  const nextSlide = useCallback(() => {
    goToSlide((activeSlide + 1) % heroSlides.length);
  }, [activeSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length);
  }, [activeSlide, goToSlide]);

  useEffect(() => {
    if (reduced || isPaused) return;

    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      elapsedRef.current += delta;

      const pct = Math.min(100, (elapsedRef.current / SLIDE_DURATION_MS) * 100);
      setProgressPct(pct);

      const remainingPct = 100 - pct;
      setThumbHidden(remainingPct >= 25 && remainingPct <= 90);

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        goToSlide((activeSlide + 1) % heroSlides.length);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeSlide, goToSlide, isPaused, reduced]);

  const currentSlide = heroSlides[activeSlide];
  const baseSlide = heroSlides[baseSlideIndex];
  const upcomingIndices = heroSlides
    .map((_, idx) => idx)
    .filter((idx) => idx !== activeSlide);

  return (
    <article className="adani-sus-page">
      {/* 1. Hero Banner (#section-bannerNew) */}
      <section
        ref={bannerRef}
        id="section-bannerNew"
        className="sus-banner"
        aria-label={title}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="sus-banner-slider">
          <div className="sus-layer sus-layer-1">
            <Image
              src={baseSlide.image}
              alt={baseSlide.alt}
              fill
              priority
              sizes="100vw"
              className="sus-banner-img"
            />
          </div>

          <motion.div
            key={`layer2-${activeSlide}`}
            className="sus-layer sus-layer-2"
            initial={
              fromRect && !reduced
                ? {
                    top: fromRect.top,
                    left: fromRect.left,
                    width: fromRect.width,
                    height: fromRect.height,
                    borderRadius: 8,
                  }
                : {
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    borderRadius: 0,
                  }
            }
            animate={{
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              borderRadius: 0,
            }}
            transition={{
              duration: reduced ? 0 : 1.1,
              ease: [0.175, 0.885, 0.32, 1.08],
            }}
          >
            <Image
              src={currentSlide.image}
              alt={currentSlide.alt}
              fill
              priority
              sizes="100vw"
              className="sus-banner-img"
            />
          </motion.div>

          <div className="sus-banner-scrim" aria-hidden="true" />

          {/* Bottom-left Editorial Title (bottom: 105px; left: 5.56%; max-width: 53%) */}
          <div key={`wrap-${activeSlide}`} className="sus-text-wraper">
            <motion.h1
              className="sus-hero-title"
              initial={reduced ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 1.1,
                delay: reduced ? 0 : 0.5,
                ease: [0.645, 0.045, 0.355, 1],
              }}
            >
              {currentSlide.title}
            </motion.h1>
          </div>

          {/* Upcoming Slide Thumbnail Cards (.card-wrapper) */}
          <div
            className={`sus-card-wrapper${thumbHidden ? " sThumbHide" : ""}`}
            aria-label="Upcoming sustainability slides"
          >
            {upcomingIndices.map((idx) => {
              const slide = heroSlides[idx];
              return (
                <button
                  key={slide.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  disabled={isNavLocked}
                  className="sus-scard"
                  aria-label={`View ${slide.title}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="180px"
                    className="sus-scard-img"
                  />
                  <span className="sus-scard-scrim" aria-hidden="true" />
                  <span className="sus-scard-title">{slide.title}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Pagination (.custom-pagintion) */}
          <div className="sus-custom-pagintion">
            <button
              type="button"
              onClick={prevSlide}
              disabled={isNavLocked}
              className="sus-nav-arrow"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              disabled={isNavLocked}
              className="sus-nav-arrow"
              aria-label="Next slide"
            >
              <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <div className="sus-autoplay-progress" aria-hidden="true">
              <div className="sus-pbar" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {/* Breadcrumb (.breadcrumb-wrapper) */}
          <div className="sus-breadcrumb-wrapper">
            <nav aria-label="Breadcrumb" className="sus-breadcrumb">
              <ul>
                <li>
                  <Link href="/" aria-label="Home">
                    <Home size={14} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <span>Sustainability</span>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* 2. Intro TextBox (.introsection.oddbg -> .Com_textBox.darkBg) */}
      <div className="sus-introsection sus-oddbg">
        <div className="sus-textbox-component">
          <SubTitleAnimation>
            <div className="sus-morecontent">
              <p>
                Prem Industries India Limited adopts an integrated, policy-anchored approach to sustainability across its manufacturing operations — powered by 400MW of installed solar energy (scaling to 500MW by 2030), Zero Water Discharge across all facilities, a dedicated plastic recycling unit, and CPCB-validated Extended Producer Responsibility.
              </p>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="sus-more-extra">
                      Our facilities eliminate liquid waste through pretreatment, filtration, evaporation, and crystallization, while adhering to FSC, Sedex, BRCS Packaging Materials, GMP, cGMP, ISO 22000:2018, ISO 14001:2015, and ISO 9001:2015 standards.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SubTitleAnimation>
          <SubTitleAnimation delay={0.1}>
            <button
              type="button"
              className="sus-readmre-btn"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Read Less" : "Read More"}
            </button>
          </SubTitleAnimation>
        </div>
      </div>

      {/* 3. Alternating Story Sections (.stories-detail-main) */}
      {storySections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className={`sus-stories-detail-main sus-${section.tone}`}
          aria-labelledby={`${section.id}-title`}
        >
          <div className="sus-detailWrapper">
            <div className="sus-container-fluid">
              <div
                className={`sus-blog-container${section.reverse ? " sus-right-align" : ""}`}
              >
                <div className="sus-top-heading-block">
                  <TitleAnimation>
                    <h2 id={`${section.id}-title`} className="sus-main-h2">
                      {section.heading}
                    </h2>
                  </TitleAnimation>
                  <SubTitleAnimation delay={0.05}>
                    <p className="sus-main-intro">{section.intro}</p>
                  </SubTitleAnimation>
                </div>

                <div className="sus-left-section">
                  <ColumnAnimationSingle>
                    <div className="sus-image-wrap-container">
                      <div className="sus-img-box">
                        <Image
                          src={section.image}
                          alt={section.imageAlt}
                          fill
                          sizes="(max-width: 960px) 100vw, 48vw"
                          className="sus-story-img"
                        />
                      </div>
                    </div>
                  </ColumnAnimationSingle>
                </div>

                <div className="sus-right-section">
                  <ColumnAnimationSingle delay={0.14}>
                    <div className="sus-blog-content">
                      <h3 className="sus-sub-h2">{section.subheading}</h3>
                      <p>{section.body}</p>
                    </div>
                  </ColumnAnimationSingle>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 4. Bottom ThumbWithTwoButtons Section (.Com_better-tomorrow) */}
      <section className="sus-thumbWithTwoButtons sus-oddbg" aria-label="Sustainability Commitment & Standards">
        <div className="sus-Com_better-tomorrow">
          <div className="sus-container-fluid">
            <div className="sus-better-tomorrow-wrap">
              <div className="sus-left-sec">
                <ColumnAnimationSingle className="sus-bt-img-wrap">
                  <div className="sus-bt-img-box">
                    <Image
                      src="/sustainability/power-the-future.webp"
                      alt="Our Commitment to Sustainability"
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="sus-story-img"
                    />
                  </div>
                </ColumnAnimationSingle>
                <ColumnAnimationSingle delay={0.18} className="sus-bt-heading-wrap">
                  <div className="sus-right-heading">
                    <h2>&ldquo;OUR COMMITMENT TO SUSTAINABILITY&rdquo;</h2>
                    <span className="sus-left-space">
                      FSC · Sedex · BRCS · GMP · cGMP · ISO 22000:2018 · ISO 14001:2015 · ISO 9001:2015
                    </span>
                  </div>
                </ColumnAnimationSingle>
              </div>

              <ColumnAnimationSingle delay={0.28} className="sus-right-sec">
                <div className="sus-btn-wrap">
                  <div className="sus-flex-btn">
                    <Link href="/infrastructure" className="sus-gradient-button">
                      Manufacturing Infrastructure
                    </Link>
                  </div>
                  <div className="sus-flex-btn">
                    <Link href="/quality" className="sus-gradient-button">
                      Quality &amp; Compliance
                    </Link>
                  </div>
                  <div className="sus-flex-btn">
                    <Link href="/contact" className="sus-gradient-button">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </ColumnAnimationSingle>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
