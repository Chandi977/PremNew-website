"use client";

import Image from "next/image";
import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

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

const industries = [
  {
    name: "Consumer Durables & Appliances",
    href: "/injection-molding",
    description:
      "Plastic components for home appliances, consumer electronics, and durable goods through injection moulding and OEM/ODM programs.",
    image: "/img/products/home-cooler.jpeg",
    imageAlt: "Consumer durables and appliance components at Prem Industries India Limited",
  },
  {
    name: "E-commerce & Logistics",
    href: "/products",
    description:
      "Corrugated boxes, mailers, tapes, and protective packaging for fulfilment, retail, and e-commerce supply chains.",
    image: "/img/products/corrugated-boxes.jpg",
    imageAlt: "Corrugated packaging boxes at Prem Industries India Limited",
  },
  {
    name: "Automotive & Mobility",
    href: "/sheet-metal-components",
    description:
      "Precision sheet metal components, press shop parts, and fabrication for automotive and mobility OEM supply chains.",
    image: "/img/products/sheet-press.jpg",
    imageAlt: "Sheet metal pressing for automotive components at Prem Industries India Limited",
  },
  {
    name: "FMCG & Food",
    href: "/products",
    description:
      "Flexible laminates, pouches, cartons, and food-safe packaging for fast-moving consumer goods and food brands.",
    image: "/img/products/flexible-laminates-pouches.jpg",
    imageAlt: "Flexible laminates and pouches for FMCG packaging at Prem Industries India Limited",
  },
  {
    name: "Electronics & Electrical",
    href: "/injection-molding",
    description:
      "Housings, enclosures, and components for electronics and electrical equipment through injection moulding and sheet metal fabrication.",
    image: "/img/products/injection-machine.png",
    imageAlt: "Injection moulding for electronics components at Prem Industries India Limited",
  },
  {
    name: "Industrial & Infrastructure",
    href: "/sheet-metal-components",
    description:
      "Structural steel, fabricated components, and industrial parts for infrastructure, construction, and engineering projects.",
    image: "/img/products/sheet-fabrication.jpg",
    imageAlt: "Sheet metal fabrication for infrastructure at Prem Industries India Limited",
  },
];

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
];

export default function IndustriesPage() {
  return (
    <article
      className="industries-page"
      style={{
        "--font-display": rubik.variable,
        "--font-sans": openSans.variable,
      } as React.CSSProperties}
    >
      <nav aria-label="Breadcrumb" className="industries-breadcrumb">
        <ol>
          {breadcrumbItems.map((crumb, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={crumb.label} className="industries-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <>
                    <Link href={crumb.href}>{crumb.label}</Link>
                    <span className="industries-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <header className="industries-hero">
        <div className="industries-shell industries-hero-inner">
          <h1 className="industries-hero-title">Industries We Support</h1>
          <p className="industries-hero-lede">
            Prem Industries serves OEM, industrial and high-volume commercial
            buyers across six core markets. Each industry maps customer
            requirements to the relevant Prem business, manufacturing
            capability, and application.
          </p>
        </div>
      </header>

      <div className="industries-shell industries-grid">
        {industries.map((industry) => (
          <section key={industry.name} className="industry-tile">
            <a href={industry.href} className="industry-link">
              <div className="industry-media">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                  className="industry-img"
                />
              </div>
              <div className="industry-body">
                <h2 className="industry-title">{industry.name}</h2>
                <p className="industry-description">{industry.description}</p>
              </div>
            </a>
          </section>
        ))}
      </div>

      <section className="industries-note">
        <div className="industries-shell">
          <p>
            Individual industry pages are published as relevant products,
            capabilities, application examples and approved customer evidence
            become available. In the meantime, explore the relevant business
            division above for industry-specific solutions.
          </p>
        </div>
      </section>
    </article>
  );
}
