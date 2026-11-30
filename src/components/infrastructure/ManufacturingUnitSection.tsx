"use client";

import Image from "next/image";
import Link from "next/link";

import { type ManufacturingUnit } from "./data";

export function ManufacturingUnitSection({ unit }: { unit: ManufacturingUnit }) {
  const isImageLeft = unit.layout === "image-left";

  return (
    <section
      className={`infra-unit-section ${isImageLeft ? "infra-unit--image-left" : "infra-unit--content-left"}`}
      id={unit.anchor}
    >
      <div className="infra-container">
        <div className="infra-unit-grid">
          {isImageLeft ? (
            <>
              <div className="infra-unit-media">
                <div className="infra-unit-slider">
                  {unit.images.map((img, i) => (
                    <div key={img.src} className="infra-slider-slide">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 960px) 100vw, 46vw"
                        className="infra-image infra-slider-image"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  ))}
                  {unit.images.length > 1 && (
                    <>
                      <button
                        className="infra-slider-nav infra-slider-prev"
                        aria-label="Previous image"
                      >
                        <span className="sr-only">Previous</span>
                      </button>
                      <button
                        className="infra-slider-nav infra-slider-next"
                        aria-label="Next image"
                      >
                        <span className="sr-only">Next</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="infra-unit-content">
                <span className="infra-unit-number">{unit.number}</span>
                <h2>{unit.title}</h2>
                <p className="infra-unit-division">{unit.division}</p>
                <div className="infra-unit-divider" aria-hidden="true" />
                <p>{unit.content}</p>
                <div className="infra-unit-capabilities">
                  <h3>Key capabilities</h3>
                  <ul className="infra-capability-list">
                    {unit.capabilities.map((cap) => (
                      <li key={cap}>
                        <span className="infra-capability-bullet" aria-hidden="true" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
                {unit.stats && unit.stats.length > 0 && (
                  <div className="infra-unit-stats">
                    <dl className="infra-unit-stats-grid">
                      {unit.stats.map((stat) => (
                        <div key={stat.label} className="infra-unit-stat">
                          <dt>{stat.label}</dt>
                          <dd>{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                <p className="infra-unit-location">
                  <strong>Location:</strong> {unit.location}
                </p>
                <Link href={unit.ctaHref} className="infra-unit-cta">
                  {unit.ctaLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="infra-unit-content">
                <span className="infra-unit-number">{unit.number}</span>
                <h2>{unit.title}</h2>
                <p className="infra-unit-division">{unit.division}</p>
                <div className="infra-unit-divider" aria-hidden="true" />
                <p>{unit.content}</p>
                <div className="infra-unit-capabilities">
                  <h3>Key capabilities</h3>
                  <ul className="infra-capability-list">
                    {unit.capabilities.map((cap) => (
                      <li key={cap}>
                        <span className="infra-capability-bullet" aria-hidden="true" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
                {unit.stats && unit.stats.length > 0 && (
                  <div className="infra-unit-stats">
                    <dl className="infra-unit-stats-grid">
                      {unit.stats.map((stat) => (
                        <div key={stat.label} className="infra-unit-stat">
                          <dt>{stat.label}</dt>
                          <dd>{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                <p className="infra-unit-location">
                  <strong>Location:</strong> {unit.location}
                </p>
                <Link href={unit.ctaHref} className="infra-unit-cta">
                  {unit.ctaLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="infra-unit-media">
                <div className="infra-unit-slider">
                  {unit.images.map((img, i) => (
                    <div key={img.src} className="infra-slider-slide">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 960px) 100vw, 46vw"
                        className="infra-image infra-slider-image"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  ))}
                  {unit.images.length > 1 && (
                    <>
                      <button
                        className="infra-slider-nav infra-slider-prev"
                        aria-label="Previous image"
                      >
                        <span className="sr-only">Previous</span>
                      </button>
                      <button
                        className="infra-slider-nav infra-slider-next"
                        aria-label="Next image"
                      >
                        <span className="sr-only">Next</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
