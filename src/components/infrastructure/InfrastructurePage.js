import Image from "next/image";
import Link from "next/link";

import {
  infrastructureFootprintIntro,
  infrastructurePageData,
} from "@/app/_shared/pages/infrastructure";

import "./infrastructure-page.css";

const { hero, footprint, plant, equipment, expansion } = infrastructurePageData;

function StatIcon({ name }) {
  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10c-1.7 0-3 1.3-3 3v1h6v-1c0-1.7-1.3-3-3-3" />
        <circle cx="6" cy="10" r="2" />
        <circle cx="14" cy="10" r="2" />
        <path d="M4 20h16v2H4z" />
      </svg>
    );
  }

  if (name === "factory") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12h20v8H2zM6 6h12v6H6z" />
        <path d="M12 10h-1V6h-2v4H9v2h2v2h2v-2h-1z" />
      </svg>
    );
  }

  if (name === "area") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5h7v7M12 12l-3-3M12 12l3-3M12 12l-3 3M12 12l3 3" />
      </svg>
    );
  }

  if (name === "warehouse") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12h20v8H2zM4 12h16v6H4z" />
        <path d="M8 12h8v4H8zM12 14h4v2h-4z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 3.38 4 7.5 4 7.5s4-4.12 4-7.5c0-3.87-3.13-7-7-7" />
      <circle cx="12" cy="9" r="2" />
    </svg>
  );
}

function ArrowLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={className}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export default function InfrastructurePage({
  title,
  lede,
  heroImage,
  heroImageAlt,
}) {
  const footprintIntro = infrastructureFootprintIntro(lede);

  return (
    <article className="infrastructure-page">
      <header className="infra-hero">
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="infra-hero-image"
          formats={["image/avif", "image/webp"]}
        />
        <div className="infra-hero-scrim" aria-hidden="true" />
        <div className="infra-hero-diagonal" aria-hidden="true" />
        <div className="infra-container infra-hero-shell">
          <div className="infra-hero-content">
            <div className="infra-hero-kicker" aria-hidden="true" />
            <h1>{title}</h1>
            <p>{hero.lede}</p>
          </div>
        </div>
      </header>

      <section
        className="infra-section infra-footprint"
        aria-labelledby="infra-footprint-title"
      >
        <div className="infra-container">
          <div className="infra-section-head">
            <h2 id="infra-footprint-title">{footprint.heading}</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
            <p>{footprintIntro}</p>
          </div>
          <dl className="infra-figures">
            {footprint.stats.map((item) => (
              <div key={item.label}>
                <StatIcon name={item.icon} />
                <dd>{item.value}</dd>
                <dt>{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        className="infra-section infra-plant"
        aria-labelledby="infra-plant-title"
      >
        <div className="infra-container">
          <div className="infra-plant-grid">
            <div className="infra-plant-copy">
              <h2 id="infra-plant-title">{plant.heading}</h2>
              <p>{plant.copy}</p>
              <dl className="infra-fact-table">
                {plant.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ArrowLink href={plant.link.href} className="infra-text-link">
                {plant.link.label}
              </ArrowLink>
            </div>
            <div className="infra-plant-media">
              <Image
                src={plant.image.src}
                alt={plant.image.alt}
                fill
                sizes="(max-width: 960px) 100vw, 56vw"
                className="infra-image"
                formats={["image/avif", "image/webp"]}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="infra-section infra-equipment"
        aria-labelledby="infra-equipment-title"
      >
        <div className="infra-container">
          <div className="infra-equipment-intro">
            <div>
              <h2 id="infra-equipment-title">{equipment.heading}</h2>
              <div className="infra-heading-rule" aria-hidden="true" />
            </div>
            <p>{equipment.copy}</p>
          </div>
          <ul className="infra-gallery" aria-label={equipment.galleryAriaLabel}>
            {equipment.gallery.map((item) => (
              <li
                key={item.src}
                className={
                  "infra-gallery-item" +
                  (item.size === "large" ? " is-large" : "") +
                  (item.size === "press" ? " is-press" : "")
                }
              >
                <div className="infra-gallery-media">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      item.size === "press"
                        ? "(max-width: 720px) 100vw, 85vw"
                        : "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 24vw"
                    }
                    className="infra-image"
                    formats={["image/avif", "image/webp"]}
                  />
                  <div className="infra-gallery-label">{item.label}</div>
                </div>
              </li>
            ))}
          </ul>
          <ArrowLink
            href={equipment.link.href}
            className="infra-text-link infra-gallery-link"
          >
            {equipment.link.label}
          </ArrowLink>
        </div>
      </section>

      <section
        className="infra-expansion"
        aria-labelledby="infra-expansion-title"
      >
        <div className="infra-expansion-media-bg">
          <Image
            src={expansion.background.src}
            alt={expansion.background.alt}
            fill
            sizes="100vw"
            className="infra-image"
            formats={["image/avif", "image/webp"]}
          />
        </div>
        <div className="infra-container">
          <div className="infra-expansion-shell">
            <div className="infra-expansion-grid">
              <div className="infra-expansion-copy">
                <h2 id="infra-expansion-title">{expansion.heading}</h2>
                <p>{expansion.copy}</p>
                <dl className="infra-investment">
                  <div>
                    <dt>{expansion.investment.label}</dt>
                    <dd>{expansion.investment.value}</dd>
                  </div>
                </dl>
                <ArrowLink href={expansion.link.href} className="infra-text-link">
                  {expansion.link.label}
                </ArrowLink>
              </div>
              <div className="infra-expansion-plan">
                <h3>{expansion.planHeading}</h3>
                <ol className="infra-timeline">
                  {expansion.plan.map((item) => (
                    <li key={item.detail}>
                      <span className="infra-timeline-period">{item.period}</span>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
