"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import "./infrastructure.css";
import "./infrastructure-index3.css";
import { InfrastructureHero } from "./InfrastructureHero";
import { OperationalExcellence } from "./OperationalExcellence";
import {
  infrastructureGallery,
  manufacturingUnits,
  technologySlides,
} from "./data";

function UnitIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 14h32v20H8zM14 14v20M34 14v20M20 20h8M20 28h8" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    case 1:
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M24 6 40 14v20L24 42 8 34V14L24 6Z" stroke="currentColor" strokeWidth="2.2" />
          <path d="M8 14l16 8 16-8M24 22v20" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 2:
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M6 16h36v18H6zM6 25h36M14 16v18M24 16v18M34 16v18" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    default:
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M10 38V14l14-6 14 6v24M18 38V24h12v14" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
  }
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10 3.5 5.5 8 10 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function InfrastructurePage({
  title,
  lede,
  heroImage,
  heroImageAlt,
}: {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
}) {
  const [techPage, setTechPage] = useState(0);
  const totalPages = Math.ceil(technologySlides.length / 3);
  const visibleSlides = technologySlides.slice(techPage * 3, techPage * 3 + 3);

  const sixfold = [
    infrastructureGallery[1], // Unit 01
    infrastructureGallery[3], // Production floor
    infrastructureGallery[0], // Aerial best.jpg
    infrastructureGallery[2], // Unit 03
    infrastructureGallery[7], // Press shop
    infrastructureGallery[12], // Solar
  ];

  return (
    <article className="infrastructure-page infra-ind3">
      <InfrastructureHero
        title={title}
        lede={lede}
        heroImage={heroImage}
        heroImageAlt={heroImageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Infrastructure", href: "/infrastructure" },
        ]}
      />

      {/* 1. Dark 4-Column Manufacturing Units Band (index-3 fn_cs_services_classic) */}
      <section className="ind3-services-band" aria-label="Manufacturing divisions">
        <a
          className="ind3-play-anchor"
          href="#infra-facilities"
          aria-label="Jump to manufacturing facilities"
        >
          <ArrowRightIcon />
        </a>

        <div className="ind3-shell">
          <ul className="ind3-services-grid ind3-services-grid--photo">
            {manufacturingUnits.map((unit, idx) => (
              <li key={unit.id}>
                <div className="ind3-service-bg" aria-hidden="true">
                  <Image
                    src={unit.images[0].src}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                  />
                  <span className="ind3-service-scrim" />
                </div>
                <div className="ind3-service-body">
                  <div className="ind3-service-icon">
                    <UnitIcon index={idx} />
                  </div>
                  <span className="ind3-unit-tag">{unit.number}</span>
                  <h3>{unit.title}</h3>
                  <p>{unit.capabilities.slice(0, 3).join(" · ")}</p>
                  <Link className="ind3-link-light" href={unit.ctaHref}>
                    <span>Explore Division</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="ind3-intro-strip">
        <div className="ind3-shell ind3-intro-highlight">
          <div className="ind3-intro-highlight-copy">
            <span className="ind3-highlight-eyebrow">Manufacturing Footprint · Since 1966</span>
            <p>
              Prem Industries India Limited operates four specialised manufacturing units across
              Ghaziabad, Greater Noida and Dadri—integrating packaging, corrugation, steel
              processing and precision sheet metal fabrication under strict process control.
            </p>
          </div>
          <Link className="ind3-dark-btn" href="/research-and-development">
            R&amp;D &amp; Engineering
          </Link>
        </div>
      </div>

      {/* 2. Sixfold Asymmetric Gallery + Red CTA + 4 Counters (index-3 fn_cs_sixfold_gallery) */}
      <section className="ind3-sixfold-section" aria-label="Infrastructure gallery and scale">
        <div className="ind3-shell">
          <div className="ind3-sixfold-grid">
            <div className="ind3-sixfold-col">
              <figure className="ind3-sixfold-item ind3-sixfold-item--sm">
                <Image
                  src={sixfold[0].src}
                  alt={sixfold[0].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 28vw"
                />
              </figure>
              <figure className="ind3-sixfold-item ind3-sixfold-item--sm">
                <Image
                  src={sixfold[1].src}
                  alt={sixfold[1].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 28vw"
                />
              </figure>
            </div>

            <div className="ind3-sixfold-col">
              <figure className="ind3-sixfold-item ind3-sixfold-item--lg">
                <Image
                  src={sixfold[2].src}
                  alt={sixfold[2].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </figure>
              <figure className="ind3-sixfold-item ind3-sixfold-item--lg">
                <Image
                  src={sixfold[3].src}
                  alt={sixfold[3].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </figure>
            </div>

            <div className="ind3-sixfold-col">
              <figure className="ind3-sixfold-item ind3-sixfold-item--sm">
                <Image
                  src={sixfold[4].src}
                  alt={sixfold[4].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 28vw"
                />
              </figure>
              <figure className="ind3-sixfold-item ind3-sixfold-item--sm">
                <Image
                  src={sixfold[5].src}
                  alt={sixfold[5].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 28vw"
                />
              </figure>
            </div>
          </div>

          <div className="ind3-sixfold-caption">
            <p>
              From greenfield sheet metal fabrication in Dadri to automated 5-ply corrugation in
              Greater Noida and multi-layer flexible converting in Ghaziabad, every plant is built
              for repeatable industrial output.
            </p>
            <Link className="ind3-full-red-btn" href="/quality">
              Explore Quality &amp; Compliance
            </Link>
          </div>

          <div className="ind3-counters-row">
            <div className="ind3-counter-item">
              <h3>1966</h3>
              <p>Established</p>
            </div>
            <div className="ind3-counter-item">
              <h3>04</h3>
              <p>Specialised Units</p>
            </div>
            <div className="ind3-counter-item">
              <h3>40–650T</h3>
              <p>Unit 04 Press Capacity</p>
            </div>
            <div className="ind3-counter-item">
              <h3>0.5 MW</h3>
              <p>Solar Power at Unit 3</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Manufacturing Technology Carousel (index-3 fn_cs_personal_reviews) */}
      <section className="ind3-tech-section" aria-labelledby="ind3-tech-heading">
        <div className="ind3-shell">
          <div className="ind3-tech-head">
            <h2 id="ind3-tech-heading">Manufacturing Technology &amp; Processes</h2>
          </div>

          <div className="ind3-tech-cards">
            {visibleSlides.map((slide) => (
              <article className="ind3-tech-card" key={slide.id}>
                <div className="ind3-tech-thumb">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </article>
            ))}
          </div>

          <div className="ind3-tech-nav">
            <div className="ind3-tech-progress" aria-hidden="true">
              <div
                className="ind3-tech-progress-fill"
                style={{ width: `${((techPage + 1) / totalPages) * 100}%` }}
              />
            </div>
            <div className="ind3-tech-buttons">
              <button
                type="button"
                className="ind3-tech-btn"
                aria-label="Previous technology processes"
                onClick={() => setTechPage((p) => (p - 1 + totalPages) % totalPages)}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className="ind3-tech-btn"
                aria-label="Next technology processes"
                onClick={() => setTechPage((p) => (p + 1) % totalPages)}
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Unit Facilities Showcase (Our 4 Units only) */}
      <section className="ind3-elegant-section" id="infra-facilities">
        <div className="ind3-shell">
          <div className="ind3-elegant-head">
            <h2>Our Manufacturing Facilities</h2>
            <p>
              Four dedicated industrial units across Ghaziabad, Greater Noida and Dadri supporting
              packaging and metal engineering programmes.
            </p>
          </div>

          <div className="ind3-units-2x2">
            {manufacturingUnits.map((unit) => (
              <article className="ind3-unit-card" key={unit.id}>
                <div className="ind3-unit-media ind3-unit-media--std">
                  <Image
                    src={unit.images[0].src}
                    alt={unit.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                  />
                </div>
                <div className="ind3-unit-meta">
                  <span className="ind3-unit-cat">
                    {unit.number} · {unit.division}
                  </span>
                  <h3>{unit.title}</h3>
                  <p>{unit.location}</p>
                  <Link href={unit.ctaHref}>{unit.ctaLabel} →</Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Operational Excellence & Quality Control */}
      <OperationalExcellence />

      {/* 6. Closing Enquiry Split (index-3 bottom contact block) */}
      <section className="ind3-enquiry-section" aria-label="Manufacturing enquiry">
        <div className="ind3-shell ind3-enquiry-grid">
          <div className="ind3-enquiry-card">
            <h2>Discuss your manufacturing requirement</h2>
            <p>
              Connect with our engineering and production teams to review plant capabilities,
              tooling readiness and capacity schedules.
            </p>
          </div>

          <div className="ind3-enquiry-links">
            <div className="ind3-enquiry-row">
              <div>
                <strong>Facility Visit &amp; RFQs</strong>
                <span>Schedule a plant walkthrough or submit technical drawings</span>
              </div>
              <Link className="ind3-dark-btn" href="/contact">
                Contact Our Team
              </Link>
            </div>
            <div className="ind3-enquiry-row">
              <div>
                <strong>Clientele &amp; Sectors</strong>
                <span>Explore OEM and enterprise partnerships across India</span>
              </div>
              <Link className="ind3-dark-btn" href="/clients">
                View Clients
              </Link>
            </div>
            <div className="ind3-enquiry-row">
              <div>
                <strong>Our Journey Since 1966</strong>
                <span>Trace Prem Industries&apos; expansion across four units</span>
              </div>
              <Link className="ind3-dark-btn" href="/about/our-journey">
                Our Journey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
