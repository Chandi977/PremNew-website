import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Rubik, Open_Sans } from "next/font/google";

import { buildPageMetadata } from "@/app/_shared/seo";
import SeoPageScripts from "@/components/common/SeoPageScripts";

import "@/styles/prem-unified.css";
import "./industries.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ind-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ind-sans",
  display: "swap",
});

const route = "/industries" as const;

export const metadata = buildPageMetadata({
  route,
  title: "Industries We Support | Prem Industries India Limited",
  description:
    "Prem Industries serves OEM, industrial and high-volume commercial buyers across six core markets. Each industry maps customer requirements to the relevant Prem business, manufacturing capability, and application across packaging, sheet metal, injection moulding and steel processing.",
  image: "/sheetmetal/about.jpg",
  imageAlt: "Prem Industries India Limited manufacturing facility",
});

const featuredIndustries = [
  {
    name: "Consumer Durables & Appliances",
    href: "/injection-molding",
    ctaLabel: "Explore Injection Moulding",
    description:
      "Plastic components for home appliances, consumer electronics, and durable goods through injection moulding and OEM/ODM programs.",
    image: "/img/products/home-cooler.jpeg",
    imageAlt:
      "Consumer durables and appliance components at Prem Industries India Limited",
  },
  {
    name: "E-commerce & Logistics",
    href: "/products",
    ctaLabel: "Explore Packaging Solutions",
    description:
      "Corrugated boxes, mailers, tapes, and protective packaging for fulfilment, retail, and e-commerce supply chains.",
    image: "/img/products/home-hero-packaging.jpg",
    imageAlt: "Corrugated packaging boxes at Prem Industries India Limited",
  },
];

const coreIndustries = [
  {
    name: "Automotive & Mobility",
    href: "/sheet-metal-components",
    ctaLabel: "Explore Sheet Metal",
    description:
      "Precision sheet metal components, press shop parts, and fabrication for automotive and mobility OEM supply chains.",
    image: "/img/products/sheet-press.jpg",
    imageAlt:
      "Sheet metal pressing for automotive components at Prem Industries India Limited",
  },
  {
    name: "FMCG & Food",
    href: "/products",
    ctaLabel: "Explore Packaging",
    description:
      "Flexible laminates, pouches, cartons, and food-safe packaging for fast-moving consumer goods and food brands.",
    image: "/img/products/paper-cups-and-plates.jpg",
    imageAlt:
      "Food-safe packaging boxes, cups, and plates at Prem Industries India Limited",
    imagePosition: "92% center",
  },
  {
    name: "Electronics & Electrical",
    href: "/injection-molding",
    ctaLabel: "Explore Moulding Capabilities",
    description:
      "Housings, enclosures, and components for electronics and electrical equipment through injection moulding and sheet metal fabrication.",
    image: "/img/products/injection-line.webp",
    imageAlt:
      "Injection moulding line for electronics components at Prem Industries India Limited",
  },
  {
    name: "Industrial & Infrastructure",
    href: "/sheet-metal-components",
    ctaLabel: "Explore Steel & Fabrication",
    description:
      "Structural steel, fabricated components, and industrial parts for infrastructure, construction, and engineering projects.",
    image: "/img/products/sheet-weld.jpg",
    imageAlt:
      "Sheet metal fabrication and welding for infrastructure at Prem Industries India Limited",
  },
];

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
];

export default function IndustriesPage() {
  return (
    <article
      className={`pm-unified industries-page ${rubik.variable} ${openSans.variable}`}
    >
      <SeoPageScripts
        route={route}
        title="Industries We Support | Prem Industries India Limited"
        description="Prem Industries serves OEM, industrial and high-volume commercial buyers across six core markets. Each industry maps customer requirements to the relevant Prem business, manufacturing capability, and application across packaging, sheet metal, injection moulding and steel processing."
        breadcrumbs={breadcrumbItems}
        image="/sheetmetal/about.jpg"
      />
      <nav aria-label="Breadcrumb" className="pm-unified-breadcrumb">
        <div className="pm-unified-shell">
          <ol>
            {breadcrumbItems.map((crumb, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <li key={crumb.label} className="pm-unified-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span
                        className="pm-unified-breadcrumb-sep"
                        aria-hidden="true"
                      >
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <header className="industries-hero pm-unified-hero">
        <div className="pm-unified-hero-media">
          <Image
            src="/sheetmetal/about.jpg"
            alt="Prem Industries India Limited manufacturing facility"
            fill
            priority
            sizes="100vw"
            className="pm-unified-hero-img industries-hero-img"
          />
          <div className="pm-unified-hero-scrim" aria-hidden="true" />
        </div>
        <div className="pm-unified-shell pm-unified-hero-inner">
          <div className="pm-unified-hero-copy">
            <h1 className="pm-unified-h1">Industries We Support</h1>
            <p className="pm-unified-hero-lede">
              Prem Industries serves OEM, industrial and high-volume commercial
              buyers across six core markets. Each industry maps customer
              requirements to the relevant Prem business, manufacturing
              capability, and application.
            </p>
          </div>
        </div>
      </header>

      {featuredIndustries.map((industry, index) => {
        const isReversed = index % 2 === 1;
        return (
          <section
            key={industry.name}
            className={`pm-unified-section ${isReversed ? "pm-unified-section--surface" : ""}`}
          >
            <div className="pm-unified-shell">
              <div
                className={`pm-unified-split ${isReversed ? "pm-unified-split--reverse" : ""}`}
              >
                <div className="pm-unified-split-copy">
                  <h2 className="pm-unified-h2">{industry.name}</h2>
                  <p className="pm-unified-body">{industry.description}</p>
                  <Link
                    href={industry.href}
                    className="pm-unified-btn pm-unified-btn--primary industries-featured-link"
                  >
                    <span>{industry.ctaLabel}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <div
                  className={`pm-unified-split-media ${index === 0 ? "pm-unified-split-media--angled" : ""}`}
                >
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(max-width: 980px) 100vw, 52vw"
                    className="pm-unified-split-img"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="pm-unified-section">
        <div className="pm-unified-shell">
          <div className="industries-grid-head">
            <h2 className="pm-unified-h2">
              Industrial, FMCG &amp; Engineering Markets
            </h2>
            <p className="pm-unified-body">
              Dedicated production lines across sheet metal pressing, injection
              moulding, and high-speed packaging serve regulated and high-volume
              supply chains.
            </p>
          </div>

          <div className="industries-showcase-grid">
            {coreIndustries.map((industry) => (
              <section key={industry.name} className="industries-sector-item">
                <Link href={industry.href} className="industries-sector-link">
                  <div className="industries-sector-media">
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 46vw"
                      className="industries-sector-img"
                      style={
                        "imagePosition" in industry && industry.imagePosition
                          ? { objectPosition: industry.imagePosition }
                          : undefined
                      }
                    />
                  </div>
                  <div className="industries-sector-body">
                    <h3 className="pm-unified-h3 industries-sector-title">
                      {industry.name}
                    </h3>
                    <p className="industries-sector-desc">
                      {industry.description}
                    </p>
                    <span className="industries-sector-cta">
                      <span>{industry.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="pm-unified-section pm-unified-section--surface pm-unified-section--compact">
        <div className="pm-unified-shell industries-note-inner">
          <p className="pm-unified-body industries-note-copy">
            Individual industry pages are published as relevant products,
            capabilities, application examples and approved customer evidence
            become available. In the meantime, explore the relevant business
            division above for industry-specific solutions.
          </p>
          <div className="industries-note-actions">
            <Link
              href="/products"
              className="pm-unified-btn pm-unified-btn--primary"
            >
              Explore Businesses
            </Link>
            <Link
              href="/contact"
              className="pm-unified-btn pm-unified-btn--secondary"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
