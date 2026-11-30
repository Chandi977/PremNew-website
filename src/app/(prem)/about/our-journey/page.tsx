"use client";

import Image from "next/image";
import Link from "next/link";

import { pdfCopy } from "@/lib/pdf-copy";

import { Rubik, Open_Sans } from "next/font/google";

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

const milestoneImages: Record<string, string> = {
  "1966": "/about/about.jpg",
  "1977": "/img/products/home-hero-packaging.jpg",
  "2005": "/img/products/offset-printed-cartons-folding-cartons.jpg",
  "2006": "/img/products/corrugated-boxes.jpg",
  "2006-2012": "/sheetmetal/press-new.jpg",
  "2013": "/sheetmetal/about.jpg",
  "2017": "/img/products/rigid-boxes.jpg",
  "2019": "/img/products/flexible-laminates-pouches.jpg",
  "April 2022": "/img/products/rollabel-labels.jpg",
  "June 2022": "/img/products/rigid-boxes.jpg",
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Journey", href: "/about/our-journey" },
];

export default function OurJourneyPage() {
  return (
    <article
      className="our-journey-page"
      style={{
        "--font-display": rubik.variable,
        "--font-sans": openSans.variable,
      } as React.CSSProperties}
    >
      {/* Breadcrumb navigation */}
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

      {/* Premium industrial hero banner */}
      <section className="oj-hero">
        <div className="oj-shell">
          <div className="oj-hero-inner">
            <div className="oj-hero-content">
              <h1 className="oj-hero-heading">
                <span className="oj-hero-part--our">Our</span>
                <span className="oj-hero-part--journey">Journey</span>
              </h1>
              <p className="oj-hero-subtitle">
                A legacy of manufacturing excellence, innovation and continuous growth.
              </p>
            </div>
            <div className="oj-hero-image">
              <Image
                src="/sheetmetal/about.jpg"
                alt="Prem Industries manufacturing facility - corrugation and packaging production"
                fill
                priority
                sizes="100vw"
                className="oj-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company journey introduction */}
      <section className="oj-intro">
        <div className="oj-shell">
          <div className="oj-intro-layout">
            <div className="oj-intro-accent" />
            <div className="oj-intro-content">
              <p>
                Founded over five decades ago, Prem Industries India Limited embarked on its
                journey with a commitment to redefine packaging standards. With a focus on
                innovation, quality and customer satisfaction, we have expanded our capabilities,
                diversified our product range and evolved into a comprehensive manufacturing
                solutions provider, serving a wide spectrum of industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Year-based milestone timeline (no decorative connectors) */}
      <section className="oj-timeline" aria-labelledby="oj-timeline-title">
        <div className="oj-shell">
          <h2 id="oj-timeline-title" className="oj-timeline-heading">
            Manufacturing Journey
          </h2>
          <span className="oj-heading-rule" aria-hidden="true" />
          <ul className="oj-timeline-list">
            {timeline.map((item) => (
              <li key={item.year} className="oj-timeline-item">
                <div className="oj-timeline-year">{item.year}</div>
                <div className="oj-timeline-content">
                  <Image
                    src={milestoneImages[item.year] || "/about/about.jpg"}
                    alt={item.event}
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    className="oj-timeline-img"
                  />
                  <p className="oj-timeline-event">{item.event}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Growth in Numbers */}
      <section className="oj-growth">
        <div className="oj-shell">
          <div className="oj-growth-inner">
            <div className="oj-growth-stats">
              <h2 className="oj-growth-heading">Our Growth in Numbers</h2>
              <div className="oj-stats-row">
                <div className="oj-stat">
                  <span className="oj-stat-value">5+</span>
                  <span className="oj-stat-label">Decades of Manufacturing</span>
                </div>
                <div className="oj-stat-separator" />
                <div className="oj-stat">
                  <span className="oj-stat-value">4</span>
                  <span className="oj-stat-label">Manufacturing Units</span>
                </div>
                <div className="oj-stat-separator" />
                <div className="oj-stat">
                  <span className="oj-stat-value">Multiple</span>
                  <span className="oj-stat-label">Product Categories</span>
                </div>
                <div className="oj-stat-separator" />
                <div className="oj-stat">
                  <span className="oj-stat-value">Diverse</span>
                  <span className="oj-stat-label">Industry Segments</span>
                </div>
              </div>
            </div>
            <div className="oj-growth-image">
              <Image
                src="/sheetmetal/best.jpg"
                alt="Prem Industries manufacturing facility - factory exterior"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 40vw"
                className="oj-facility-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Prem Industries Story */}
      <section className="oj-story" aria-labelledby="oj-story-title">
        <div className="oj-shell">
          <h2 id="oj-story-title" className="oj-story-heading">
            The Prem Industries Story
          </h2>
          <span className="oj-heading-rule" aria-hidden="true" />
          <div className="oj-story-content">
            {pdfCopy.history.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
