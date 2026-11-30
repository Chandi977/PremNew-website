"use client";

import Image from "next/image";
import Link from "next/link";

export function InfrastructureHero({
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
  return (
    <header className="infra-hero" aria-label="Hero section">
      <Image
        src={heroImage}
        alt={heroImageAlt}
        fill
        priority
        sizes="100vw"
        className="infra-hero-image"
      />
      <div className="infra-hero-overlay" aria-hidden="true" />
      <div className="infra-hero-accent" aria-hidden="true" />
      <div className="infra-container infra-hero-shell">
        <div className="infra-hero-content">
          <div className="infra-hero-kicker" aria-hidden="true" />
          <h1>{title}</h1>
          <p className="infra-hero-subheading">
            Built for Scale. Engineered for Excellence.
          </p>
          <p>{lede}</p>
        </div>
      </div>
    </header>
  );
}
