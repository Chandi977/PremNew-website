import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  clientsMetadata,
  clientsPageData,
} from "@/lib/pages/clients";

import "./clients.css";

export const metadata: Metadata = clientsMetadata;

const { hero, featured } = clientsPageData;

export default function ClientsPage() {
  return (
    <div className="clients-page">
      <section className="clients-hero" aria-labelledby="clients-heading">
        <div className="container-site clients-hero-grid">
          <div>
            <p className="clients-eyebrow">{hero.eyebrow}</p>
            <h1 id="clients-heading">{hero.heading}</h1>
            <p className="clients-lede">{hero.lede}</p>
            <div className="clients-actions">
              <Link href={hero.actions[0].href} className="clients-button">
                {hero.actions[0].label}
              </Link>
              <a
                href={hero.actions[1].href}
                className="clients-source-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.actions[1].label}
              </a>
            </div>
          </div>

          <dl className="clients-stats">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="clients-banner">
        <div className="clients-banner-inner">
          <Image
            src={hero.banner.src}
            alt={hero.banner.alt}
            width={1920}
            height={363}
            sizes="100vw"
            priority
          />
        </div>
      </div>

      <section
        className="clients-section clients-section--surface"
        aria-labelledby="featured-heading"
      >
        <div className="site-shell-tight">
          <div className="clients-section-head">
            <p className="clients-kicker">{featured.kicker}</p>
            <h2 id="featured-heading">{featured.heading}</h2>
            <p className="clients-section-description">
              {featured.description}
            </p>
          </div>

          <ul className="clients-featured-list">
            <li key={featured.firstClient.name}>
              <span className="clients-featured-name">
                {featured.firstClient.name}
              </span>
              <span className="clients-featured-context">
                {featured.firstClient.context}
              </span>
            </li>
            {featured.brands.map((brand) => (
              <li key={brand}>
                <span className="clients-featured-name">{brand}</span>
                <span className="clients-featured-context">
                  {featured.brandContext}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
