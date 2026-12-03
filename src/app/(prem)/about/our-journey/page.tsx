import Image from "next/image";
import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";
import { pdfCopy } from "@/lib/pdf-copy";

import "./our-journey.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-sans",
  display: "swap",
});

const timeline = pdfCopy.timeline as Array<{ year: string; event: string }>;

const milestoneImages: Record<string, { src: string; alt: string }> = {
  "1966": {
    src: "/about/about.jpg",
    alt: "Prem Industries India Limited manufacturing roots since 1966",
  },
  "1977": {
    src: "/img/products/home-hero-packaging.jpg",
    alt: "First corrugation machine installation and early operations",
  },
  "2005": {
    src: "/img/products/offset-printed-cartons-folding-cartons.jpg",
    alt: "Offset printing setup at Prem Industries",
  },
  "2006": {
    src: "/img/products/corrugated-boxes.jpg",
    alt: "Automated corrugation line production",
  },
  "2006-2012": {
    src: "/sheetmetal/press-new.jpg",
    alt: "Phase of expansion and new manufacturing technologies",
  },
  "2013": {
    src: "/sheetmetal/about.jpg",
    alt: "Greater Noida manufacturing facility spread over 2 lac sq. ft.",
  },
  "2017": {
    src: "/img/products/flexible-laminates-pouches.jpg",
    alt: "Tailor-made flexible packaging solutions",
  },
  "2019": {
    src: "/img/products/rollabel-labels.jpg",
    alt: "Paper coating division for label stocks and specialty tapes",
  },
  "April 2022": {
    src: "/sheetmetal/best.jpg",
    alt: "Prem Industries became a Limited Company in April 2022",
  },
  "June 2022": {
    src: "/img/portfolio/single/2/1.jpg",
    alt: "Rigid box manufacturing division introduced in June 2022",
  },
};

const legacyStats = [
  { value: "50+ Years", label: "of Manufacturing Experience" },
  { value: "4", label: "Manufacturing Units" },
  { value: "3", label: "Industrial Locations" },
  { value: "Integrated", label: "Packaging & Sheet Metal" },
];

const evolutionPillars = [
  {
    title: "Foundation",
    description:
      "Established our base in corrugation and built strong, long-term customer relationships.",
    image: "/img/products/corrugated-boxes.jpg",
    alt: "Corrugated packaging foundation at Prem Industries",
  },
  {
    title: "Expansion",
    description:
      "Scaled capacity, added new technologies and strengthened our manufacturing footprint across locations.",
    image: "/img/products/home-hero-packaging.jpg",
    alt: "Automated packaging production line at Prem Industries",
  },
  {
    title: "Diversification",
    description:
      "Broadened into rigid boxes, flexible packaging and paper coating, creating a more integrated and resilient business.",
    image: "/img/portfolio/single/2/1.jpg",
    alt: "Diversified rigid boxes and packaging solutions",
  },
];

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Journey", href: "/about/our-journey" },
];

export default function OurJourneyPage() {
  return (
    <article className={`our-journey-page ${rubik.variable} ${openSans.variable}`}>
      {/* Breadcrumb */}
      <div className="oj-shell">
        <nav aria-label="Breadcrumb" className="oj-breadcrumb">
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

      {/* Hero: Full-width facility image with angled deep-navy content panel */}
      <FirstFoldHero as="header" className="oj-hero" defaultOffset={194}>
        <div className="oj-hero-media">
          <Image
            src="/img/products/home-hero-packaging.jpg"
            alt="Prem Industries manufacturing floor and corrugation production line"
            fill
            priority
            sizes="100vw"
            className="oj-hero-img"
          />
        </div>
        <div className="oj-hero-panel">
          <div className="oj-hero-panel-inner">
            <h1 className="oj-hero-heading">Our Journey</h1>
            <span className="oj-hero-rule" aria-hidden="true" />
            <p className="oj-hero-subtitle">
              From a pioneering corrugation setup to a diversified manufacturing
              group, Prem Industries has grown through innovation, quality and
              long-term partnerships since 1966.
            </p>
            <div className="oj-hero-facts">
              <div className="oj-hero-fact">
                <span className="oj-hero-fact-kicker">Established</span>
                <strong className="oj-hero-fact-value">1966</strong>
              </div>
              <div className="oj-hero-fact">
                <span className="oj-hero-fact-copy">
                  50+ years of
                  <br />
                  manufacturing excellence
                </span>
              </div>
            </div>
          </div>
        </div>
      </FirstFoldHero>

      {/* A Legacy of Growth */}
      <section className="oj-legacy" aria-labelledby="oj-legacy-title">
        <div className="oj-shell">
          <AboutSectionReveal>
            <div className="oj-legacy-grid">
              <div className="oj-legacy-copy">
                <h2 id="oj-legacy-title" className="oj-section-heading">
                  A Legacy of Growth
                </h2>
                <span className="oj-heading-rule" aria-hidden="true" />
                <p>
                  Prem Industries India Limited has evolved from a single
                  corrugation setup into a diversified manufacturing group with
                  capabilities across packaging and sheet metal. Over the decades,
                  we have consistently invested in technology, expanded our
                  infrastructure and built long-term partnerships with leading
                  brands, driven by a commitment to quality, reliability and
                  customer success.
                </p>
              </div>
              <div className="oj-legacy-media">
                <Image
                  src="/sheetmetal/best.jpg"
                  alt="Aerial view of Prem Industries manufacturing unit"
                  fill
                  sizes="(max-width: 980px) 100vw, 48vw"
                  className="oj-cover-img"
                />
              </div>
            </div>
          </AboutSectionReveal>

          <AboutSectionReveal delay={0.08}>
            <dl className="oj-stats-bar" aria-label="Company scale highlights">
              {legacyStats.map((stat) => (
                <div key={stat.value} className="oj-stat-card">
                  <dt className="oj-stat-label">{stat.label}</dt>
                  <dd className="oj-stat-value">{stat.value}</dd>
                  <span className="oj-stat-rule" aria-hidden="true" />
                </div>
              ))}
            </dl>
          </AboutSectionReveal>
        </div>
      </section>

      {/* Milestones That Shaped Us */}
      <section className="oj-milestones" aria-labelledby="oj-milestones-title">
        <div className="oj-shell">
          <div className="oj-section-head">
            <h2 id="oj-milestones-title" className="oj-section-heading">
              Milestones That Shaped Us
            </h2>
            <span className="oj-heading-rule" aria-hidden="true" />
          </div>

          <ol className="oj-milestone-list">
            {timeline.map((item, index) => {
              const isReversed = index % 2 === 1;
              const media = milestoneImages[item.year] ?? {
                src: "/about/about.jpg",
                alt: item.event,
              };
              return (
                <li
                  key={item.year}
                  className={`oj-milestone-row${isReversed ? " oj-milestone-row--reverse" : ""}`}
                >
                  <div className="oj-milestone-media">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className="oj-cover-img"
                    />
                  </div>
                  <div className="oj-milestone-copy">
                    <time className="oj-milestone-year">{item.year}</time>
                    <p className="oj-milestone-event">{item.event}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* How We Evolved */}
      <section className="oj-evolved" aria-labelledby="oj-evolved-title">
        <div className="oj-shell">
          <div className="oj-section-head">
            <h2 id="oj-evolved-title" className="oj-section-heading">
              How We Evolved
            </h2>
            <span className="oj-heading-rule" aria-hidden="true" />
          </div>

          <div className="oj-evolved-grid">
            {evolutionPillars.map((pillar) => (
              <article key={pillar.title} className="oj-evolved-card">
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
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="oj-evolved-rule" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Our Manufacturing Footprint CTA */}
      <section className="oj-cta" aria-labelledby="oj-cta-title">
        <div className="oj-shell oj-cta-inner">
          <div className="oj-cta-copy">
            <h2 id="oj-cta-title">
              Explore Our
              <br />
              Manufacturing Footprint
            </h2>
            <p>
              Our facilities across Ghaziabad, Greater Noida and Dadri are
              equipped with advanced technology to deliver quality at scale.
            </p>
          </div>
          <Link href="/locations" className="oj-cta-button">
            View Our Units
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
