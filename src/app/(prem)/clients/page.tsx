import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import type { Metadata } from "next";

import { CLIENTS_DATA } from "@/components/features/ClientDirectoryData";
import {
  ClientsHero,
  ClientsInteractiveShowcase,
  PartnershipHighlights,
} from "@/components/features";
import SeoPageScripts from "@/components/common/SeoPageScripts";

import "@/styles/components/clients.css";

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
    images: [
      {
        url: "/clients/Sunset Skyline Business Partnership.webp",
        width: 1920,
        height: 363,
        alt: "Prem Industries client network",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prem Industries Clients | Industrial Manufacturing Partners",
    description: "Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing.",
    images: ["/clients/Sunset Skyline Business Partnership.webp"],
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Clients", href: "/clients" },
];

export default function ClientsPage() {
  return (
    <article className={`clients-page ${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route={route}
        title="Prem Industries Clients | Industrial Manufacturing Partners"
        description="Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing."
        breadcrumbs={breadcrumbItems}
        image="/clients/Sunset Skyline Business Partnership.webp"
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
                      <span
                        className="clients-breadcrumb-sep"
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
        </nav>
      </div>

      <ClientsHero
        heroImage="/clients/Sunset Skyline Business Partnership.webp"
        heroImageAlt="Prem Industries business and manufacturing partnership"
      />

      <ClientsInteractiveShowcase clients={CLIENTS_DATA} />

      <PartnershipHighlights />
    </article>
  );
}

