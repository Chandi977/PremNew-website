"use client";

import Image from "next/image";

import { Rubik, Open_Sans } from "next/font/google";

import { researchDevelopmentPageData } from "@/lib/pages/research-development";

import "./research-development.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rd-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rd-sans",
  display: "swap",
});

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
    <article
      className="rd-page"
      style={{
        "--font-rd-display": rubik.variable,
        "--font-rd-sans": openSans.variable,
      }}
    >
      <header className="rd-hero">
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="rd-hero-image"
        />
        <div className="rd-hero-scrim" aria-hidden="true" />
        <div className="rd-hero-shell">
          <div className="rd-hero-content">
            <span className="rd-hero-accent" aria-hidden="true" />
            <h1>{title}</h1>
            <p>{lede}</p>
          </div>
        </div>
      </header>

      <section className="rd-section rd-overview" aria-labelledby="rd-overview-title">
        <div className="rd-container">
          <div className="rd-editorial-grid">
            <div className="rd-copy">
              <h2 id="rd-overview-title">{overview.heading}</h2>
              <span className="rd-heading-rule" aria-hidden="true" />
              <p>{overview.copy}</p>
            </div>
            <div className="rd-media">
              <Image
                src={overview.image.src}
                alt={overview.image.alt}
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                className="rd-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rd-section rd-focus" aria-labelledby="rd-focus-title">
        <div className="rd-container">
          <h2 id="rd-focus-title">Key focus areas</h2>
          <span className="rd-heading-rule" aria-hidden="true" />
          <div className="rd-focus-grid">
            {focusAreas.map((area) => (
              <div key={area.title} className="rd-focus-item">
                <Image
                  src={area.icon}
                  alt=""
                  width={600}
                  height={400}
                  className="rd-focus-image"
                />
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
          <div className="rd-editorial-grid rd-editorial-grid--image-first">
            <div className="rd-media">
              <Image
                src={infrastructure.image.src}
                alt={infrastructure.image.alt}
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                className="rd-image"
              />
            </div>
            <div className="rd-copy">
              <h2 id="rd-infrastructure-title">{infrastructure.heading}</h2>
              <span className="rd-heading-rule" aria-hidden="true" />
              <p>{infrastructure.copy}</p>
              <ul className="rd-capabilities">
                {infrastructure.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="rd-section rd-process" aria-labelledby="rd-process-title">
        <div className="rd-container">
          <div className="rd-copy-center">
            <h2 id="rd-process-title">{process.heading}</h2>
            <span className="rd-heading-rule" aria-hidden="true" />
            <p className="rd-process-description">{process.description}</p>
          </div>
          <div className="rd-process-grid">
            {process.stages.map((stage) => (
              <div key={stage.title} className="rd-process-item">
                <div className="rd-process-media">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, (max-width: 1400px) 30vw, 300px"
                    className="rd-image"
                  />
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
          <span className="rd-heading-rule" aria-hidden="true" />
          <div className="rd-businesses-grid">
            {businesses.items.map((item) => (
              <div key={item.business} className="rd-business-item">
                <a href={item.link} className="rd-business-link">
                  <div className="rd-business-media">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1100px) 100vw, 33vw"
                      className="rd-image"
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
                </a>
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
        />
        <div className="rd-container rd-closing-content">
          <div className="rd-closing-panel">
            <h2>{closing.heading}</h2>
            <span className="rd-heading-rule" aria-hidden="true" />
            <p>{closing.copy}</p>
            <a href={closing.cta.href} className="rd-cta">
              {closing.cta.label}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
