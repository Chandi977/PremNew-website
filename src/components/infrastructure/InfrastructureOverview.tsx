"use client";

import Image from "next/image";

export function InfrastructureOverview({
  heading,
  paragraphs,
  imageSrc,
  imageAlt,
}: {
  heading: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <section className="infra-section" aria-labelledby="infra-overview-title">
      <div className="infra-container">
        <div className="infra-overview-grid">
          <div className="infra-overview-copy">
            <h2 id="infra-overview-title">{heading}</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="infra-overview-media">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 52vw"
              className="infra-image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
