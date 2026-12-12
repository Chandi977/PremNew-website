"use client";

import Image from "next/image";
import Link from "next/link";
import { Rubik, Open_Sans } from "next/font/google";

import "./quality-page.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-sans",
  display: "swap",
});

const CORRUGATED_TESTS = [
  {
    title: "Bursting Strength",
    description: "Resistance to rupture under applied pressure.",
  },
  {
    title: "Edge Crush",
    description: "Compressive strength along the edge of corrugated board.",
  },
  {
    title: "Water Resistance",
    description: "Resistance to exposure to water under applicable test conditions.",
  },
  {
    title: "Paper Grammage and Thickness",
    description: "Measurement of paper mass per unit area and material thickness.",
  },
  {
    title: "Cobb Sizing",
    description: "Water absorption of paper or board over a specified test period.",
  },
  {
    title: "Puncture Resistance",
    description: "Resistance to penetration by a concentrated force.",
  },
  {
    title: "Scuff Resistance",
    description:
      "Resistance of the printed or finished surface to rubbing and abrasion.",
  },
  {
    title: "Box Compression",
    description:
      "Load-bearing strength of a finished corrugated box under compression.",
  },
];

const FEATURED_CARDS = [
  {
    label: "INFRASTRUCTURE",
    title: "Manufacturing capabilities built for repeatable quality.",
    description:
      "Explore the facilities, machinery and manufacturing systems that support industrial production.",
    href: "/infrastructure",
    external: false,
    img: "/img/consistency-v2/journey-06-sheet-metal-manufacturing-photograph.jpg",
    alt: "Sheet metal manufacturing photograph",
  },
  {
    label: "RESEARCH & DEVELOPMENT",
    title: "Innovation in materials and processes.",
    description:
      "Our in-house R&D team combines expertise across packaging verticals to improve existing solutions and develop new ones.",
    href: "/research-and-development",
    external: false,
    img: "/img/consistency-v2/journey-07-collaborative-design-team-from-prem-catalogue.jpg",
    alt: "Collaborative design team imagery from the company catalogue",
  },
  {
    label: "PACKAGING TECHNOLOGY",
    title: "Precision in packaging production.",
    description:
      "Explore the company's packaging equipment, printing capabilities and product development approach.",
    href: "https://prempackaging.com/packaging-technology",
    external: true,
    img: "/img/consistency-v2/journey-02-automated-corrugated-board-production-line.jpg",
    alt: "5-ply automatic corrugated board line",
  },
];

export default function QualityPage({
  title,
  heroImage = "/img/consistency-v2/infrastructure-06-sheet-metal-components-facility.jpg",
  heroImageAlt = "Prem Industries sheet metal manufacturing floor",
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/infrastructure" },
    { label: "Quality & Assurance", href: "/quality" },
  ],
}) {
  void title;

  return (
    <article
      id="quality"
      className={`quality-page ${rubik.variable} ${openSans.variable}`}
    >
      <section className="q-hero">
        <div className="q-hero-bg">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="q-shell q-hero-inner">
          <h1>Quality &amp; Assurance</h1>
          <p>
            Quality assurance is built into our manufacturing processes, from
            raw material inspection and in-process controls to laboratory testing
            and final dispatch approval.
          </p>
          <div className="q-hero-actions">
            <a className="q-button" href="#testing">
              Testing &amp; inspection
            </a>
            <Link className="q-round-link" href="/awards">
              <span className="q-circle" aria-hidden="true">
                →
              </span>{" "}
              AWARDS &amp; CERTIFICATIONS
            </Link>
          </div>
        </div>
        <nav className="q-crumb q-shell" aria-label="Breadcrumb">
          {breadcrumbs.map((item, idx) => (
            <span key={`${item.href}-${idx}`}>
              {idx > 0 && <span className="q-crumb-sep">/</span>}
              {idx === breadcrumbs.length - 1 ? (
                <span>{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </span>
          ))}
        </nav>
      </section>

      <section className="q-shell q-section q-opening">
        <h2>
          Our standards reflect
          <br />
          our commitment.
        </h2>
        <div>
          <p>
            We have created an efficient manufacturing ecosystem to stay
            compliant and deliver packaging solutions consistently to achieve
            customer satisfaction. Our internal setup supports a wide range of
            packaging requirements with advanced equipment and dedicated quality
            testing facilities.
          </p>
          <p>
            Across our industrial businesses, structured workflows, production
            checkpoints and inspection protocols support consistent execution
            and customer requirements.
          </p>
        </div>
      </section>

      <section className="q-excellence">
        <div className="q-excellence-copy">
          <div className="q-excellence-copy-inner">
            <h2>Excellence in every process.</h2>
            <p>
              Our quality teams bring together professional testing instruments,
              in-house laboratory facilities and process controls. Regular
              product-quality analysis helps align manufacturing output with
              customer expectations.
            </p>
            <a href="#testing" className="q-excellence-link">
              <span className="q-excellence-circle" aria-hidden="true">
                →
              </span>
              <span>Explore our quality process</span>
            </a>
          </div>
        </div>
        <div className="q-excellence-strip" aria-hidden="true">
          <div className="q-ribbon">
            <span className="q-ribbon-stars">★ ★ ★</span>
            <strong>ISO</strong>
            <span>CERTIFIED</span>
          </div>
          <div className="q-strip-line" />
          <div className="q-strip-vertical">PREM QUALITY ASSURANCE</div>
        </div>
        <figure className="q-excellence-photo">
          <Image
            src="/img/consistency-v2/research-04-tool-room-machining-equipment.jpg"
            alt="Prem Industries in-house tool room and machining equipment"
            fill
            sizes="(max-width: 650px) 100vw, 48vw"
          />
        </figure>
      </section>

      <section className="q-shell q-section" id="testing">
        <div className="q-test-head">
          <h2>Testing &amp; inspection.</h2>
          <p>
            Our packaging quality-control information lists eight tests for
            corrugated packaging. Specialist-operated laboratory equipment
            supports evaluation of material properties and finished packaging
            performance.
          </p>
        </div>
        <div className="q-test-layout">
          <div className="q-photo-stack">
            <figure className="q-major">
              <Image
                src="/img/consistency-v2/research-05-prem-quality-testing-laboratory.jpg"
                alt="Prem company catalogue photograph of quality-control laboratory"
                fill
                sizes="(max-width: 650px) 100vw, 44vw"
              />
            </figure>
            <figure className="q-minor">
              <Image
                src="/img/consistency-v2/research-07-specialist-operating-quality-testing-equipment.jpg"
                alt="Laboratory specialist operating quality testing equipment"
                fill
                sizes="(max-width: 650px) 50vw, 22vw"
              />
            </figure>
            <figure className="q-minor">
              <Image
                src="/img/consistency-v2/research-10-quality-specialists-inspecting-packaging.jpg"
                alt="Prem quality team inspecting packaging"
                fill
                sizes="(max-width: 650px) 50vw, 22vw"
              />
            </figure>
            <figcaption>
              In-house laboratory and packaging inspection · Company catalogue
              imagery
            </figcaption>
          </div>
          <div className="q-test-table">
            {CORRUGATED_TESTS.map((test) => (
              <article key={test.title} className="q-test">
                <h3>{test.title}</h3>
                <p>{test.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="q-statement">
        <div className="q-statement-bg" aria-hidden="true">
          <Image
            src="/img/consistency-v2/infrastructure-17-warehouse-and-quality.jpg"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="q-shell">
          <div className="q-statement-inner">
            <span className="q-quote" aria-hidden="true">
              “
            </span>
            <div>
              <h2>
                Integrated manufacturing capability.
                <br />
                Process and technology discipline.
              </h2>
              <p>Quality checks at the heart of repeatable production.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="q-featured q-section">
        <div className="q-shell">
          <h2>Featured</h2>
          <div className="q-featured-grid">
            {FEATURED_CARDS.map((card) => (
              <article key={card.label} className="q-feature">
                {card.external ? (
                  <a
                    className="q-feature-visual"
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 650px) 100vw, 33vw"
                    />
                    <span className="q-feature-label">{card.label}</span>
                  </a>
                ) : (
                  <Link className="q-feature-visual" href={card.href}>
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 650px) 100vw, 33vw"
                    />
                    <span className="q-feature-label">{card.label}</span>
                  </Link>
                )}
                <div className="q-by">
                  By <Link href="/">Prem Industries India Limited</Link>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                {card.external ? (
                  <a
                    className="q-button"
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read More →
                  </a>
                ) : (
                  <Link className="q-button" href={card.href}>
                    Read More →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
