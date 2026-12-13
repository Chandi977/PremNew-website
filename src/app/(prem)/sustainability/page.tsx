import { Rubik, Open_Sans } from "next/font/google";
import type { Metadata } from "next";

import { SustainabilityView } from "@/components/sustainability/SustainabilityPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sus-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sus-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Sustainable Manufacturing India | Prem Industries | Prem Industries India Limited",
  description: "Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact.",
  keywords: ["sustainable manufacturing India", "green manufacturing initiative", "eco-friendly packaging India", "sustainable industrial manufacturing"],
  alternates: { canonical: "/sustainability" },
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Sustainable Manufacturing India | Prem Industries | Prem Industries India Limited", description: "Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact.", url: "/sustainability", images: [{ url: "/home/Sustainability.webp", alt: "Sustainability at Prem Industries India Limited" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Sustainable Manufacturing India | Prem Industries | Prem Industries India Limited", description: "Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact.", images: ["/home/Sustainability.webp"] },
};

export default function SustainabilityPage() {
  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route="/sustainability"
        title="Sustainable Manufacturing India | Prem Industries"
        description="Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sustainability", href: "/sustainability" },
        ]}
        image="/home/Sustainability.webp"
      />
      <SustainabilityView
        title="Sustainable Manufacturing India | Prem Industries"
        lede="Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact."
        heroImage="/home/Sustainability.webp"
        heroImageAlt="Sustainability at Prem Industries India Limited"
      />
    </div>
  );
}
