import { Award, Star } from "lucide-react";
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
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.25 6.25 4.75 8.75 9.75 3.75"
        stroke="currentColor"
        strokeWidth="1.7"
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
            <span className="pm-delivery-rule" aria-hidden="true" />

            <HomeSubtitleReveal delay={0.08}>
              <div className="pm-delivery-copy">
                {delivery.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </HomeSubtitleReveal>

            <HomeColumnReveal delay={0.14}>
              <div className="pm-delivery-cert">
                <span className="pm-delivery-cert-icon" aria-hidden="true">
                  <Award size={30} strokeWidth={1.5} />
                </span>
                <div className="pm-delivery-cert-text">
                  <strong>ISO 9001:2015 &amp; FSC</strong>
                  <span>Certified Quality Operations</span>
                </div>
              </div>
            </HomeColumnReveal>
          </div>

          <div className="pm-delivery-right">
            <HomeColumnReveal delay={0.18} className="pm-delivery-right-reveal">
              <div className="pm-delivery-panel">
                <div className="pm-delivery-banner-wrap">
                  <div className="pm-delivery-banner">
                    <div className="pm-delivery-banner-left">
                      <p className="pm-delivery-banner-kicker">
                        Prem Industries
                        <br />
                        India Limited
                      </p>
                      <div className="pm-delivery-banner-stat">
                        <strong>1977</strong>
                        <span>
                          Established
                          <br />
                          Legacy
                        </span>
                      </div>
                    </div>

                    <div className="pm-delivery-banner-media">
                      <Image
                        src={delivery.figure.src}
                        alt={delivery.figure.alt}
                        fill
                        sizes="(max-width: 980px) 100vw, 24vw"
                        className="pm-delivery-banner-img"
                      />
                    </div>
                  </div>

                  <div className="pm-delivery-ribbon" aria-hidden="true">
                    <span className="pm-delivery-ribbon-stars">
                      <Star size={10} fill="currentColor" strokeWidth={0} />
                      <Star size={12} fill="currentColor" strokeWidth={0} />
                      <Star size={10} fill="currentColor" strokeWidth={0} />
                    </span>
                    <strong className="pm-delivery-ribbon-num">4</strong>
                    <span className="pm-delivery-ribbon-label">
                      Specialized
                      <br />
                      Units
                    </span>
                  </div>
                </div>

                <ul
                  className="pm-capabilities"
                  aria-label={delivery.ariaLabel}
                >
                  {delivery.capabilities.map((capability) => (
                    <li
                      key={capability.slice(0, 24)}
                      className="pm-capability-row"
                    >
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
