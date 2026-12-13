import type { Metadata } from "next";
import { Rubik, Open_Sans } from "next/font/google";

import { InfrastructurePage } from "@/components/infrastructure/InfrastructurePage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-infra-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-infra-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Industrial Manufacturing Infrastructure India | Prem Industries | Prem Industries India Limited",
  description: "Prem Industries operates industrial manufacturing infrastructure across specialised manufacturing units in Uttar Pradesh, with production infrastructure covering packaging, sheet metal, injection moulding and steel processing. Our manufacturing facilities support precision component production, warehousing and industrial supply chain operations.",
  keywords: ["manufacturing infrastructure India", "Prem Industries manufacturing units", "industrial manufacturing facilities Uttar Pradesh", "sheet metal fabrication plant India"],
  alternates: { canonical: "/infrastructure" },
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Industrial Manufacturing Infrastructure India | Prem Industries | Prem Industries India Limited", description: "Prem Industries operates industrial manufacturing infrastructure across specialised manufacturing units in Uttar Pradesh, with production infrastructure covering packaging, sheet metal, injection moulding and steel processing. Our manufacturing facilities support precision component production, warehousing and industrial supply chain operations.", url: "/infrastructure", images: [{ url: "/home/hero-packaging.webp", alt: "Manufacturing floor and automated production lines at Prem Industries India Limited" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Industrial Manufacturing Infrastructure India | Prem Industries | Prem Industries India Limited", description: "Prem Industries operates industrial manufacturing infrastructure across specialised manufacturing units in Uttar Pradesh, with production infrastructure covering packaging, sheet metal, injection moulding and steel processing. Our manufacturing facilities support precision component production, warehousing and industrial supply chain operations.", images: ["/home/hero-packaging.webp"] },
};

export default function InfrastructureRoute() {
  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route="/infrastructure"
        title="Industrial Manufacturing Infrastructure India | Prem Industries"
        description="Prem Industries operates industrial manufacturing infrastructure across specialised manufacturing units in Uttar Pradesh, with production infrastructure covering packaging, sheet metal, injection moulding and steel processing. Our manufacturing facilities support precision component production, warehousing and industrial supply chain operations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Infrastructure", href: "/infrastructure" },
        ]}
        image="/home/hero-packaging.webp"
      />
      <InfrastructurePage />
    </div>
  );
}
