"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Rubik, Open_Sans } from "next/font/google";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/sections/AboutFirstFold";
import { motionTokens } from "@/lib/motion/motion-tokens";

import "@/styles/components/growth-and-investment.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gi-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gi-sans",
  display: "swap",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Growth & Investment", href: "/about/growth-and-investment" },
];

const goelTurnover = [
  { year: "2021–22", value: 980, highlight: false },
  { year: "2022–23", value: 1170, highlight: false },
  { year: "2023–24", value: 1435, highlight: false },
  { year: "2024–25", value: 1833, highlight: false },
  { year: "2025–26", value: 2411, highlight: true },
];

const dadriGallery = [
  {
    src: "/sheetmetal/best.webp",
    alt: "Prem Industries Unit 4 integrated manufacturing facility exterior in Dadri",
    label: "Unit 4 facility exterior",
  },
  {
    src: "/unit/Unit4.webp",
    alt: "Aerial view of Prem Industries Unit 4 manufacturing complex in Dadri",
    label: "Aerial view of Dadri campus",
  },
  {
    src: "/sheetmetal/5.jpg.webp",
    alt: "Inside Prem Industries Unit 4 press shop floor",
    label: "Unit 4 press shop floor",
  },
];

const CHART_MAX = 3000;
const Y_TICKS = [3000, 2500, 2000, 1500, 1000, 500, 0];
const EASE_STANDARD = motionTokens.easing.standard as [
  number,
  number,
  number,
  number,
];

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  delayMs = 0,
  durationMs = 1100,
  formatLocale = true,
  startFrom = 0,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delayMs?: number;
  durationMs?: number;
  formatLocale?: boolean;
  startFrom?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (reduced || !inView) return;

    let frame = 0;
    let timer = 0;

    const run = () => {
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startFrom + (target - startFrom) * eased;
        setDisplayValue(current);
        if (progress < 1) {
          frame = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };
      frame = window.requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      timer = window.setTimeout(run, delayMs);
    } else {
      run();
    }

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [inView, reduced, target, startFrom, delayMs, durationMs]);

  const shown = reduced ? target : displayValue;
  const formatted =
    decimals > 0
      ? shown.toFixed(decimals)
      : formatLocale
        ? Math.round(shown).toLocaleString("en-IN")
        : String(Math.round(shown));

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function GrowthAndInvestmentPage() {
  const reduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = dadriGallery[activeSlide];

  return (
    <article className={`growth-page ${rubik.variable} ${openSans.variable}`}>
      <div className="gi-shell">
        <nav aria-label="Breadcrumb" className="gi-breadcrumb">
          <ol>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="gi-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="gi-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* 1. First-Fold Hero (100dvh, image + text only, no diagonal lines) */}
      <FirstFoldHero as="header" className="gi-hero" defaultOffset={20}>
        <div className="gi-hero-visual" aria-hidden="true">
          <Image
            src="/growth&investment/invest.webp"
            alt="Aerial view of Prem Industries manufacturing unit"
            fill
            priority
            sizes="100vw"
            className="gi-cover-image"
          />
        </div>
        <div className="gi-shell gi-hero-grid">
          <div className="gi-hero-copy">
            <h1>
              Growth &amp;
              <br />
              Investment
            </h1>
            <p className="gi-hero-body">
              Building manufacturing capacity and investing in technology for
              sustainable, long-term growth.
            </p>
          </div>
        </div>
      </FirstFoldHero>

      <main>
        {/* 2. Investing in our manufacturing future */}
        <section
          className="gi-section gi-future"
          aria-labelledby="investing-future-title"
        >
          <div className="gi-shell">
            <div className="gi-future-grid">
              <AboutSectionReveal>
                <div className="gi-future-copy">
                  <h2 id="investing-future-title">
                    Investing in our manufacturing future
                  </h2>
                  <p>
                    From packaging to precision engineering, we continue to
                    strengthen our manufacturing capabilities through investment
                    in infrastructure, advanced technology and operational
                    efficiency.
                  </p>
                  <div className="gi-future-stats">
                    <div className="gi-future-stat">
                      <strong>
                        <AnimatedCounter
                          target={500}
                          prefix="₹"
                          suffix="+ Cr"
                          delayMs={0}
                        />
                      </strong>
                      <span>Reported total investment</span>
                    </div>
                    <div className="gi-future-stat">
                      <strong>
                        <AnimatedCounter
                          target={400}
                          prefix="₹"
                          suffix=" Cr"
                          delayMs={120}
                        />
                      </strong>
                      <span>Additional investment planned through 2030</span>
                    </div>
                  </div>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.1}>
                <div className="gi-future-media">
                  <Image
                    src="/growth&investment/culiding capacity .webp"
                    alt="Press shop production line at Prem Industries"
                    fill
                    sizes="(max-width: 960px) 100vw, 50vw"
                    className="gi-cover-image"
                  />
                </div>
              </AboutSectionReveal>
            </div>
          </div>
        </section>

        {/* 3. Growth in numbers */}
        <section
          className="gi-section gi-numbers"
          aria-labelledby="growth-numbers-title"
        >
          <div className="gi-shell">
            <AboutSectionReveal>
              <div className="gi-section-header">
                <div className="gi-section-header-left">
                  <h2 id="growth-numbers-title">Growth in numbers</h2>
                </div>
                <div className="gi-section-header-right">
                  <p>
                    Our wider group&apos;s historical turnover reflects the scale
                    of its business growth over four financial years.
                  </p>
                </div>
              </div>
            </AboutSectionReveal>

            <AboutSectionReveal delay={0.08}>
              <div className="gi-turnover-card">
                <div className="gi-turnover-head">
                  <div className="gi-turnover-title">
                    <h3>Goel Group turnover</h3>
                    <p>In crore, annualised figures</p>
                  </div>
                  <div className="gi-turnover-growth">
                    <strong>
                      <AnimatedCounter target={146} suffix="%" delayMs={80} />
                    </strong>
                    <span>growth from FY 2021–22 to FY 2025–26</span>
                  </div>
                </div>

                <figure
                  className="gi-chart-wrap"
                  aria-label="Goel Group turnover grew from ₹980 crore in 2021–22 to ₹2,411 crore in 2025–26."
                >
                  <div className="gi-chart-yaxis" aria-hidden="true">
                    {Y_TICKS.map((tick) => (
                      <span key={tick}>{tick.toLocaleString("en-IN")}</span>
                    ))}
                  </div>

                  <div className="gi-chart-plot" aria-hidden="true">
                    <div className="gi-chart-gridlines">
                      {Y_TICKS.map((tick) => (
                        <span key={tick} />
                      ))}
                    </div>

                    <div className="gi-bars-row">
                      {goelTurnover.map((item, index) => {
                        const heightPct = (item.value / CHART_MAX) * 100;
                        return (
                          <div
                            key={item.year}
                            className={`gi-bar-col ${item.highlight ? "is-highlight" : ""}`}
                          >
                            <span
                              className="gi-bar-value"
                              style={{ bottom: `${heightPct}%` }}
                            >
                              <AnimatedCounter
                                target={item.value}
                                delayMs={index * 90}
                                durationMs={900}
                              />
                            </span>
                            {reduced ? (
                              <span
                                className="gi-bar-fill"
                                style={{ height: `${heightPct}%` }}
                              />
                            ) : (
                              <motion.span
                                className="gi-bar-fill"
                                style={{
                                  height: `${heightPct}%`,
                                  transformOrigin: "bottom",
                                }}
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{
                                  duration: 0.65,
                                  delay: index * 0.09,
                                  ease: EASE_STANDARD,
                                }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="gi-bars-xlabels" aria-hidden="true">
                    {goelTurnover.map((item) => (
                      <span key={item.year}>{item.year}</span>
                    ))}
                  </div>

                  <table className="sr-only">
                    <caption>Goel Group turnover in ₹ crore</caption>
                    <thead>
                      <tr>
                        <th scope="col">Financial year</th>
                        <th scope="col">Turnover (₹ crore)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {goelTurnover.map((item) => (
                        <tr key={item.year}>
                          <th scope="row">{item.year}</th>
                          <td>₹{item.value.toLocaleString("en-IN")} crore</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </figure>

                <p className="gi-turnover-footnote">
                  Turnovers of group companies. Profiled 2025–26 figures are for
                  the wider group, as stated in the Prem Industries overview.
                </p>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        {/* 4. Expanding at Dadri */}
        <section
          className="gi-section gi-dadri"
          aria-labelledby="expanding-dadri-title"
        >
          <div className="gi-shell">
            <AboutSectionReveal>
              <div className="gi-section-header">
                <div className="gi-section-header-left">
                  <h2 id="expanding-dadri-title">Expanding at Dadri</h2>
                </div>
                <div className="gi-section-header-right">
                  <p>
                    Unit 4 brings integrated steel processing and precision
                    sheet metal manufacturing together in a dedicated
                    industrial facility.
                  </p>
                </div>
              </div>
            </AboutSectionReveal>

            <div className="gi-dadri-grid">
              <AboutSectionReveal>
                <div className="gi-gallery">
                  <div className="gi-gallery-stage">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.src}
                        className="gi-gallery-stage-motion"
                        initial={reduced ? false : { opacity: 0.25 }}
                        animate={{ opacity: 1 }}
                        exit={reduced ? undefined : { opacity: 0.25 }}
                        transition={{
                          duration: 0.28,
                          ease: EASE_STANDARD,
                        }}
                      >
                        <Image
                          src={currentSlide.src}
                          alt={currentSlide.alt}
                          fill
                          sizes="(max-width: 960px) 100vw, 52vw"
                          className="gi-cover-image"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="gi-gallery-bar">
                    <div
                      className="gi-gallery-thumbs"
                      role="tablist"
                      aria-label="Unit 4 facility gallery thumbnails"
                    >
                      {dadriGallery.map((slide, idx) => (
                        <button
                          key={slide.src}
                          type="button"
                          role="tab"
                          aria-selected={activeSlide === idx}
                          aria-label={`View ${slide.label}`}
                          className={`gi-thumb-btn ${activeSlide === idx ? "is-active" : ""}`}
                          onClick={() => setActiveSlide(idx)}
                        >
                          <Image
                            src={slide.src}
                            alt=""
                            fill
                            sizes="96px"
                            className="gi-cover-image"
                          />
                        </button>
                      ))}
                    </div>
                    <span className="gi-gallery-caption">
                      Unit 4 · Facility gallery
                    </span>
                  </div>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.1}>
                <div className="gi-dadri-copy">
                  <h3>Integrated manufacturing facility</h3>
                  <span className="gi-dadri-location">
                    Dadri, Gautam Buddh Nagar, Uttar Pradesh
                  </span>
                  <p>
                    The greenfield expansion supports coil-to-component
                    processing, fabrication and assembly for industrial,
                    automotive and appliance applications.
                  </p>

                  <div className="gi-dadri-kpis">
                    <div className="gi-dadri-kpi">
                      <strong>
                        <AnimatedCounter
                          target={75}
                          prefix="₹"
                          suffix=" Cr"
                          delayMs={0}
                        />
                      </strong>
                      <span>Initial investment</span>
                    </div>
                    <div className="gi-dadri-kpi">
                      <strong>
                        <AnimatedCounter
                          target={175}
                          prefix="₹"
                          suffix=" Cr"
                          delayMs={90}
                        />
                      </strong>
                      <span>Projected investment over three years</span>
                    </div>
                    <div className="gi-dadri-kpi">
                      <strong>
                        <AnimatedCounter
                          target={22000}
                          suffix=" m²"
                          delayMs={180}
                        />
                      </strong>
                      <span>Land area</span>
                    </div>
                    <div className="gi-dadri-kpi">
                      <strong>
                        <AnimatedCounter
                          target={4.5}
                          decimals={1}
                          suffix=" lakh"
                          delayMs={270}
                        />
                      </strong>
                      <span>Sq. ft. built-up area</span>
                    </div>
                  </div>

                  <Link href="/infrastructure" className="gi-outline-btn">
                    Explore our infrastructure
                    <span className="gi-outline-btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </AboutSectionReveal>
            </div>
          </div>
        </section>

        {/* 5. Building capacity. Preparing for tomorrow. */}
        <section
          className="gi-section gi-capacity"
          aria-labelledby="building-capacity-title"
        >
          <div className="gi-shell">
            <div className="gi-capacity-grid">
              <AboutSectionReveal>
                <div className="gi-capacity-copy">
                  <h2 id="building-capacity-title">
                    Building capacity.
                    <br />
                    Preparing for tomorrow.
                  </h2>
                  <p>
                    We are focused on higher production capacity, advanced
                    machinery, integrated digital operations and responsible
                    manufacturing.
                  </p>

                  <div className="gi-capacity-stats">
                    <div className="gi-capacity-stat">
                      <strong>
                        <AnimatedCounter
                          target={50}
                          suffix=" million"
                          delayMs={0}
                        />
                      </strong>
                      <span>Installed paper carry bag capacity per month</span>
                    </div>
                    <div className="gi-capacity-stat">
                      <strong>
                        <AnimatedCounter
                          target={2030}
                          startFrom={1990}
                          formatLocale={false}
                          delayMs={120}
                        />
                      </strong>
                      <span>Carbon neutrality target</span>
                    </div>
                  </div>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.1}>
                <div className="gi-capacity-media">
                  <Image
                    src="/growth&investment/building capacity.webp"
                    alt="Aerial view of Prem Industries manufacturing unit"
                    fill
                    sizes="(max-width: 960px) 100vw, 52vw"
                    className="gi-cover-image"
                  />
                </div>
              </AboutSectionReveal>
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}

