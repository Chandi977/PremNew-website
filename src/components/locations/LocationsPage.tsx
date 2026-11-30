"use client";

import Image from "next/image";
import Link from "next/link";

import {
  locationsPageData,
  mapsHref,
} from "@/lib/pages/locations";

import { Rubik, Open_Sans } from "next/font/google";

import "./locations.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-loc-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-loc-sans",
  display: "swap",
});

const { hero, intro, units, context } = locationsPageData;

type LocationsPageProps = {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Units", href: "/locations" },
];

export default function LocationsPageView({ title }: LocationsPageProps) {
  return (
    <article
      className="locations-page"
      style={{
        "--font-display": rubik.variable,
        "--font-sans": openSans.variable,
      } as React.CSSProperties}
    >
      <nav aria-label="Breadcrumb" className="locations-breadcrumb">
        <ol>
          {breadcrumbItems.map((crumb, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={crumb.label} className="locations-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <>
                    <Link href={crumb.href}>{crumb.label}</Link>
                    <span className="locations-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <section
        className="locations-hero"
        aria-labelledby="locations-title"
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="locations-hero__image"
        />
        <div className="locations-hero__scrim" aria-hidden="true" />
        <div className="locations-hero__inner">
          <div className="locations-shell locations-hero__shell">
            <div className="locations-hero__panel">
              <h1 id="locations-title">{title}</h1>
              <p>{hero.lede}</p>
              <Link href={hero.action.href} className="locations-hero__action">
                {hero.action.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="locations-intro"
        aria-labelledby="locations-footprint-title"
      >
        <div className="locations-shell locations-intro__grid">
          <h2 id="locations-footprint-title">{intro.heading}</h2>
          <div className="locations-intro__copy">
            <p>{intro.copy}</p>
          </div>
        </div>
        <div className="locations-shell">
          <dl className="locations-stats" aria-label={intro.statsAriaLabel}>
            {intro.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="locations-units" id="units" aria-labelledby="locations-units-title">
        <div className="locations-shell">
          <div className="locations-units__head">
            <h2 id="locations-units-title">{units.heading}</h2>
            <p>{units.description}</p>
          </div>

          <div className="locations-unit-list">
            {units.items.map((unit, index) => (
              <article
                key={unit.name}
                className={`locations-unit${index % 2 === 1 ? " locations-unit--reverse" : ""}`}
              >
                <div className="locations-unit__media">
                  <Image
                    src={unit.image.src}
                    alt={unit.image.alt}
                    fill
                    sizes="(max-width: 980px) 100vw, 46vw"
                  />
                </div>
                <div className="locations-unit__content">
                  <span className="locations-unit__number">
                    {unit.number}
                  </span>
                  <h3>{unit.name}</h3>
                  <p className="locations-unit__address">{unit.address}</p>
                  <a
                    className="locations-unit__map"
                    href={mapsHref(unit.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${unit.name} in maps`}
                  >
                    {units.mapLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="locations-context" aria-labelledby="locations-context-title">
        <div className="locations-shell locations-context__grid">
          <div>
            <h2 id="locations-context-title">{context.heading}</h2>
            <p>{context.copy}</p>
          </div>
          <Link href={context.link.href} className="locations-context__action">
            {context.link.label}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
