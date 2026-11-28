import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Industrial Manufacturing Solutions by Sector | Prem Industries",
  description:
    "Prem Industries delivers industrial manufacturing solutions by sector across automotive, home appliances, FMCG, retail, e-commerce, industrial and engineering, and logistics. We support OEM industry solutions with sector-specific manufacturing in packaging, sheet metal, injection moulding and steel processing.",
  alternates: { canonical: "/industries" },
  keywords: [
    "Industrial manufacturing solutions by sector",
    "OEM industry solutions",
    "Sector-specific manufacturing",
    "Automotive component manufacturer India",
    "Home appliance component manufacturer",
    "FMCG packaging solutions India",
    "Industrial manufacturing Delhi NCR",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Industrial Manufacturing Solutions by Sector | Prem Industries",
    description:
      "Prem Industries delivers industrial manufacturing solutions by sector across automotive, home appliances, FMCG, retail, e-commerce, industrial and logistics markets.",
    url: "/industries",
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Manufacturing Solutions by Sector | Prem Industries",
    description:
      "Prem Industries delivers industrial manufacturing solutions by sector across automotive, home appliances, FMCG, retail, e-commerce, industrial and logistics markets.",
  },
};

const industries = [
  {
    name: "Consumer Durables & Appliances",
    href: "/injection-molding",
    description:
      "Plastic components for home appliances, consumer electronics, and durable goods through injection moulding and OEM/ODM programs.",
  },
  {
    name: "E-commerce & Logistics",
    href: "/products",
    description:
      "Corrugated boxes, mailers, tapes, and protective packaging for fulfilment, retail, and e-commerce supply chains.",
  },
  {
    name: "Automotive & Mobility",
    href: "/sheet-metal-components",
    description:
      "Precision sheet metal components, press shop parts, and fabrication for automotive and mobility OEM supply chains.",
  },
  {
    name: "FMCG & Food",
    href: "/products",
    description:
      "Flexible laminates, pouches, cartons, and food-safe packaging for fast-moving consumer goods and food brands.",
  },
  {
    name: "Electronics & Electrical",
    href: "/injection-molding",
    description:
      "Housings, enclosures, and components for electronics and electrical equipment through injection moulding and sheet metal fabrication.",
  },
  {
    name: "Industrial & Infrastructure",
    href: "/sheet-metal-components",
    description:
      "Structural steel, fabricated components, and industrial parts for infrastructure, construction, and engineering projects.",
  },
];

export default function IndustriesPage() {
  return (
    <article className="industries-page">
      <header className="industries-hero">
        <div className="container">
          <h1>Industries We Support</h1>
          <p>
            Prem Industries serves OEM, industrial and high-volume commercial
            buyers across six core markets. Each industry page maps customer
            requirements to the relevant Prem business, manufacturing
            capability, and application.
          </p>
        </div>
      </header>

      <div className="container industries-grid">
        {industries.map((industry) => (
          <section
            key={industry.name}
            className="industry-card"
          >
            <h2>
              <a href={industry.href}>{industry.name}</a>
            </h2>
            <p>{industry.description}</p>
          </section>
        ))}
      </div>

      <section className="industries-note">
        <div className="container">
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
