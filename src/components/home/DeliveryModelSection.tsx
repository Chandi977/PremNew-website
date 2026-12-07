import Image from "next/image";

import { homePageData } from "@/app/_shared/pages/home";

import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";

const { delivery } = homePageData;

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.25 6.25 4.75 8.75 9.75 3.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function DeliveryModelSection() {
  return (
    <section
      id="delivery-model"
      className="pm-section pm-delivery"
      aria-labelledby="delivery-model-title"
    >
      <div className="pm-shell">
        <div className="pm-delivery-grid">
          <div className="pm-delivery-left">
            <HomeTitleReveal>
              <h2 id="delivery-model-title" className="pm-delivery-heading">
                {delivery.heading}
              </h2>
            </HomeTitleReveal>

            <HomeSubtitleReveal delay={0.08}>
              <div className="pm-delivery-copy">
                {delivery.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </HomeSubtitleReveal>

            <HomeColumnReveal delay={0.14}>
              <article
                className="pm-requirement-study"
                aria-labelledby="requirement-study-title"
              >
              <div className="pm-requirement-media">
                <Image
                  src={delivery.requirementStudy.image.src}
                  alt={delivery.requirementStudy.image.alt}
                  fill
                  sizes="(max-width: 980px) 40vw, 18vw"
                  className="pm-requirement-image"
                />
              </div>
              <div className="pm-requirement-content">
                <h3 id="requirement-study-title" className="pm-requirement-title">
                  {delivery.requirementStudy.number} {delivery.requirementStudy.title}
                </h3>
                <p className="pm-requirement-description">
                  {delivery.requirementStudy.description}
                </p>
              </div>
              </article>
            </HomeColumnReveal>

            <HomeColumnReveal delay={0.2}>
              <figure className="pm-delivery-figure">
              <div className="pm-delivery-figure-inner">
                <Image
                  src={delivery.figure.src}
                  alt={delivery.figure.alt}
                  fill
                  sizes="(max-width: 980px) 100vw, 45vw"
                  className="pm-delivery-figure-image"
                />
              </div>
              <span className="pm-delivery-accent pm-delivery-accent--navy" />
              <span className="pm-delivery-accent pm-delivery-accent--orange" />
              </figure>
            </HomeColumnReveal>
          </div>

          <div className="pm-delivery-right">
            <HomeColumnReveal delay={0.26} className="pm-delivery-right-reveal">
              <div className="pm-delivery-panel">
              <div className="pm-planning-visual">
                <div className="pm-planning-content">
                  {delivery.planning.steps.map((step) => (
                    <h3 key={step.number} className="pm-planning-step">
                      <span>{step.number}</span> {step.label}
                    </h3>
                  ))}
                  <p className="pm-planning-improvement">
                    <span>{delivery.planning.note.number}</span>{" "}
                    {delivery.planning.note.label}
                  </p>
                </div>
                <div className="pm-planning-media">
                  <div className="pm-planning-media-inner">
                    <Image
                      src={delivery.planning.image.src}
                      alt={delivery.planning.image.alt}
                      fill
                      sizes="(max-width: 980px) 100vw, 23vw"
                      className="pm-planning-image"
                    />
                  </div>
                </div>
              </div>

              <ul
                className="pm-capabilities"
                aria-label={delivery.ariaLabel}
              >
                {delivery.capabilities.map((capability) => (
                  <li key={capability.slice(0, 24)} className="pm-capability-row">
                    <span className="pm-capability-icon">
                      <CheckIcon />
                    </span>
                    <p>{capability}</p>
                  </li>
                ))}
              </ul>
            </div>
            </HomeColumnReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
