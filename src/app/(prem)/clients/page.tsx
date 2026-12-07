import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import type { Metadata } from "next";

import { CLIENTS_DATA, CLIENT_COUNT, PARTNERSHIP_HIGHLIGHTS, NETWORK_HIGHLIGHTS } from "@/app/_shared/clients-data";
import {
  ClientsHero,
  PartnershipHighlights,
  ClientLogoGrid,
  ClientNetworkSummary,
} from "@/components/clients";
import { AboutSectionReveal } from "@/components/about/AboutFirstFold";
import SeoPageScripts from "@/components/common/SeoPageScripts";

import "./clients.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-clients-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-clients-sans",
  display: "swap",
});

const route = "/clients" as const;

export const metadata: Metadata = {
  title: "Prem Industries Clients | Industrial Manufacturing Partners",
  description:
    "Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing. Our industrial manufacturing partners trust us for custom component manufacturing, contract manufacturing and scalable production support across Delhi NCR and North India.",
  keywords: [
    "Prem Industries clients",
    "industrial manufacturing partners India",
    "B2B procurement teams",
    "OEM partners India",
    "Prem Industries client network",
    "manufacturing partners Delhi NCR",
  ],
  alternates: { canonical: "/clients" },
  openGraph: {
    type: "website",
    siteName: "Prem Industries India Limited",
    title: "Prem Industries Clients | Industrial Manufacturing Partners",
    description:
      "Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing.",
    url: "/clients",
    images: [{ url: "/clients/banner.jpg", width: 1920, height: 363, alt: "Prem Industries client network" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prem Industries Clients | Industrial Manufacturing Partners",
    images: ["/clients/banner.jpg"],
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Clients", href: "/clients" },
];

export default function ClientsPage() {
  return (
    <div className={`clients-page ${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route={route}
        title="Prem Industries Clients | Industrial Manufacturing Partners"
        description="Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing."
        breadcrumbs={breadcrumbItems}
        image="/clients/banner.jpg"
      />
      <div className="site-shell-tight">
        <nav aria-label="Breadcrumb" className="clients-breadcrumb">
          <ol>
            {breadcrumbItems.map((crumb, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <li key={crumb.label} className="clients-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="clients-breadcrumb-sep" aria-hidden="true">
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
      <ClientsHero
        heroImage="/clients/banner.jpg"
        heroImageAlt="Business partners shaking hands"
      />
      <PartnershipHighlights highlights={PARTNERSHIP_HIGHLIGHTS} />
      <section className="clients-section clients-intro" aria-labelledby="clients-showcase-heading">
        <div className="site-shell-tight">
          <AboutSectionReveal>
            <div className="clients-section-head">
              <h2 id="clients-showcase-heading" className="clients-showcase-heading">
                Our Clients
              </h2>
              <p className="clients-showcase-description">
                Our client network spans consumer goods, packaging, retail,
                e-commerce, automotive, consumer appliances, electronics and
                industrial manufacturing sectors.
              </p>
            </div>
          </AboutSectionReveal>
          <ClientLogoGrid clients={CLIENTS_DATA} />
        </div>
      </section>
      <ClientNetworkSummary
        highlights={NETWORK_HIGHLIGHTS}
        totalClients={CLIENT_COUNT}
      />
    </div>
  );
}
