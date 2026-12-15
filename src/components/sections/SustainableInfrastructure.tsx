"use client";

import Image from "next/image";
import Link from "next/link";

export function SustainableInfrastructure() {
  return (
    <section className="infra-section infra-sustainable" aria-labelledby="infra-sustainable-title">
      <div className="infra-container infra-fullwidth">
        <div className="infra-sustainable-grid">
          <div className="infra-sustainable-media">
            <div className="infra-sustainable-media-wrap">
              <Image
                src="/sheetmetal/sustainability.webp"
                alt="Solar infrastructure at Prem Industries manufacturing facility"
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
                className="infra-image"
                loading="lazy"
              />
            </div>
          </div>
          <div className="infra-sustainable-content">
            <h2 id="infra-sustainable-title">Building a Responsible Manufacturing Future</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
            <p>
              Our approach to infrastructure development extends beyond manufacturing
              capacity. Through renewable energy adoption, responsible resource
              utilisation and continuous process improvement, we aim to build a more
              environmentally responsible manufacturing ecosystem.
            </p>
            <Link href="/sustainability" className="infra-sustainable-cta">
              Explore Our Sustainability Initiatives
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
