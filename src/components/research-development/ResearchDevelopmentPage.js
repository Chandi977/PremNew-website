import Image from "next/image";
import Link from "next/link";

import { researchDevelopmentPageData } from "@/lib/pages/research-development";

import "./research-development.css";

const {
  hero,
  overview,
  focusAreas,
  infrastructure,
  process,
  businesses,
  closing,
} = researchDevelopmentPageData;

export default function ResearchDevelopmentPage({
  title = hero.title,
  lede = hero.lede,
  heroImage = hero.image.src,
  heroImageAlt = hero.image.alt,
}) {
  return (
    <article className="rd-page">
      <header className="rd-hero">
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          preload
          sizes="100vw"
          className="rd-hero-image"
          key="hero-image"
        />
        <div className="rd-hero-scrim" aria-hidden="true" />
        <div className="rd-hero-diagonal" aria-hidden="true" />
        <div className="rd-container rd-hero-shell">
          <div className="rd-hero-content">
            <div className="rd-hero-accent" aria-hidden="true" />
            <h1>{title}</h1>
            <p>{lede}</p>
          </div>
        </div>
      </header>

      <section className="rd-section rd-overview" aria-labelledby="rd-overview-title">
        <div className="rd-container">
          <div className="rd-overview-grid">
            <div className="rd-overview-text">
              <h2 id="rd-overview-title">{overview.heading}</h2>
              <div className="rd-heading-rule" aria-hidden="true" />
              <p>{overview.copy}</p>
            </div>
            <div className="rd-overview-image">
              <Image
                src={overview.image.src}
                alt={overview.image.alt}
                fill
                sizes="(max-width: 1100px) 100vw, (max-width: 1440px) 46vw, 640px"
                className="rd-image"
                key="overview-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rd-section rd-focus" aria-labelledby="rd-focus-title">
        <div className="rd-container">
          <h2 id="rd-focus-title">Key focus areas</h2>
          <div className="rd-focus-grid">
            {focusAreas.map((area) => (
              <div key={area.title} className="rd-focus-item">
                <div className="rd-focus-icon">
                  <Image
                    src={area.icon}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                  />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="rd-section rd-infrastructure"
        aria-labelledby="rd-infrastructure-title"
      >
        <div className="rd-container">
          <div className="rd-infrastructure-grid">
            <div className="rd-infrastructure-image">
              <Image
                src={infrastructure.image.src}
                alt={infrastructure.image.alt}
                fill
                sizes="(max-width: 1100px) 100vw, (max-width: 1440px) 55vw, 768px"
                className="rd-image"
                key="infrastructure-image"
              />
            </div>
            <div className="rd-infrastructure-copy">
              <h2 id="rd-infrastructure-title">{infrastructure.heading}</h2>
              <p>{infrastructure.copy}</p>
              <ul className="rd-capabilities">
                {infrastructure.capabilities.map((capability) => (
                  <li key={capability}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="rd-check-icon"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M8.5 12.2 11 14.7l4.5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="rd-section rd-process" aria-labelledby="rd-process-title">
        <div className="rd-container">
          <h2 id="rd-process-title">{process.heading}</h2>
          <p className="rd-process-description">{process.description}</p>

          <div className="rd-process-grid">
            {process.stages.map((stage) => (
              <div key={stage.stage} className="rd-process-item">
                <div className="rd-process-media">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, (max-width: 1400px) 20vw, 264px"
                    className="rd-image"
                    key={`stage-${stage.stage}-image`}
                  />
                  <div className="rd-process-number">{stage.stage}</div>
                </div>
                <div className="rd-process-content">
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="rd-section rd-businesses"
        aria-labelledby="rd-businesses-title"
      >
        <div className="rd-container">
          <h2 id="rd-businesses-title">{businesses.heading}</h2>

          <div className="rd-businesses-grid">
            {businesses.items.map((item) => (
              <div key={item.business} className="rd-business-item">
                <Link href={item.link} className="rd-business-link">
                  <div className="rd-business-image">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1100px) 100vw, 33vw"
                      className="rd-image"
                      key={`business-${item.business}-image`}
                    />
                  </div>
                  <div className="rd-business-content">
                    <h3>{item.business}</h3>
                    <ul className="rd-business-focus">
                      {item.focus.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rd-closing" aria-label={closing.ariaLabel}>
        <Image
          src={closing.image.src}
          alt={closing.image.alt}
          fill
          sizes="100vw"
          className="rd-closing-image"
          key="closing-image"
        />
        <div className="rd-container rd-closing-content">
          <div className="rd-closing-panel">
            <h2>{closing.heading}</h2>
            <div className="rd-closing-rule" aria-hidden="true" />
            <p>{closing.copy}</p>
            <Link href={closing.cta.href} className="rd-cta">
              {closing.cta.label}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
