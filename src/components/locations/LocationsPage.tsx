"use client";

import Image from "next/image";
import Link from "next/link";

import { getInfoPage } from "@/lib/info-pages";

import { Rubik, Open_Sans } from "next/font/google";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";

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

const route = "/locations" as const;
const page = getInfoPage(route);

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Units", href: "/locations" },
];

const unitImageMap: Record<string, { src: string; alt: string }> = {
  "Unit 1 - Corporate Office": {
    src: "/unit/Unit1.png",
    alt: "Prem Industries Unit 1 corporate office in Ghaziabad",
  },
  "Unit 2": {
    src: "/unit/Unit-2.jpg.jpeg",
    alt: "Prem Industries Unit 2 facility in Ghaziabad",
  },
  "Unit 3": {
    src: "/unit/Unit3.png",
    alt: "Prem Industries Unit 3 facility in Greater Noida",
  },
  "Unit 4": {
    src: "/unit/Unit4.png",
    alt: "Prem Industries Unit 4 facility in Dadri",
  },
};

function FacilityUnitRow({
  unitName,
  unitAddress,
  index,
}: {
  unitName: string;
  unitAddress: string;
  index: number;
}) {
  const numberMatch = unitName.match(/Unit\s*(\d+)/i);
  const unitNumber = numberMatch ? numberMatch[1] : String(index + 1);
  const unitImage = unitImageMap[unitName] || {
    src: "/unit/Unit1.png",
    alt: "Prem Industries facility",
  };

  return (
    <AboutSectionReveal>
      <article
        className={`locations-unit${index % 2 === 1 ? " locations-unit--reverse" : ""}`}
      >
        <div className="locations-unit__media">
          <Image
            src={unitImage.src}
            alt={unitImage.alt}
            fill
            sizes="(max-width: 980px) 100vw, 46vw"
          />
        </div>
        <div className="locations-unit__content">
          <span className="locations-unit__number">{unitNumber}</span>
          <h3>{unitName}</h3>
          <p className="locations-unit__address">{unitAddress}</p>
          <a
            className="locations-unit__map"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unitAddress)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${unitName} in maps`}
          >
            Open in maps
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </AboutSectionReveal>
  );
}

export default function LocationsPageView() {
  const overviewSection = page.sections[0];
  const overviewTitle = overviewSection?.title ?? "Manufacturing Overview";
  const overviewParagraphs =
    overviewSection && (!overviewSection.kind || overviewSection.kind === "prose")
      ? overviewSection.paragraphs
      : [];
  const unitsSection = page.sections[1];
  const unitsItems = unitsSection?.kind === "list" ? unitsSection.items : [];

  return (
    <article
      className={`locations-page ${rubik.variable} ${openSans.variable}`}
    >
      <div className="locations-shell">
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
      </div>

      <FirstFoldHero
        as="section"
        className="locations-hero"
        aria-labelledby="locations-title"
        defaultOffset={198}
      >
        <Image
          src={page.heroImage}
          alt={page.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="locations-hero__image"
        />
        <div className="locations-hero__scrim" aria-hidden="true" />
        <div className="locations-hero__inner">
          <div className="locations-shell">
            <div className="locations-hero__content">
              <span className="locations-hero__rule" aria-hidden="true" />
              <h1 id="locations-title">{page.title}</h1>
              <p>{page.lede}</p>
              <Link href="#units" className="locations-hero__action">
                View our units
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </FirstFoldHero>

      <section
        className="locations-intro"
        aria-labelledby="locations-footprint-title"
      >
        <div className="locations-shell">
          <AboutSectionReveal>
            <div className="locations-intro__grid">
              <h2 id="locations-footprint-title">{overviewTitle}</h2>
              <div className="locations-intro__copy">
                {overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </AboutSectionReveal>
          <AboutSectionReveal delay={0.08}>
            <dl className="locations-stats" aria-label="Manufacturing footprint summary">
              <div>
                <dt>Specialised Units in Uttar Pradesh</dt>
                <dd>4</dd>
              </div>
              <div>
                <dt>Industrial Hubs (Ghaziabad, Greater Noida, Dadri)</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>Established Manufacturing Legacy</dt>
                <dd>1966</dd>
              </div>
            </dl>
          </AboutSectionReveal>
        </div>
      </section>

      <section className="locations-units" id="units" aria-labelledby="locations-units-title">
        <div className="locations-shell">
          <AboutSectionReveal>
            <div className="locations-units__head">
              <h2 id="locations-units-title">{unitsSection.title}</h2>
              <p>{page.lede}</p>
            </div>
          </AboutSectionReveal>

          <div className="locations-unit-list">
            {unitsItems.map((unit, index) => (
              <FacilityUnitRow
                key={unit.label}
                unitName={unit.label}
                unitAddress={unit.detail ?? ""}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="locations-context"
        aria-labelledby="locations-infrastructure-title"
      >
        <AboutSectionReveal>
          <div className="locations-shell locations-context__grid">
            <div>
              <h2 id="locations-infrastructure-title">
                Advanced Manufacturing Infrastructure
              </h2>
              <p>
                Prem Industries&apos; manufacturing infrastructure comprises four specialised
                units across three Uttar Pradesh locations, supported by advanced technology,
                in-house tooling and quality systems established since 1966. Our facilities
                support packaging solutions and sheet metal components for B2B and OEM customers.
              </p>
            </div>
            <Link
              href="/infrastructure"
              className="locations-context__action"
            >
              See our infrastructure
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </AboutSectionReveal>
      </section>
    </article>
  );
}