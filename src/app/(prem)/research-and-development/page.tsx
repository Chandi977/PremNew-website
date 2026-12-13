import type { Metadata } from "next";

import RedesignedResearchDevelopmentPage from "@/components/research-development/ResearchDevelopmentPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Research & Development | Industrial Innovation | Prem Industries",
  description: "Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal.",
  alternates: { canonical: "/research-and-development" },
  keywords: [
    "research and development manufacturing India",
    "product engineering India",
    "process optimisation manufacturing",
    "material innovation packaging India",
    "R&D injection moulding India",
    "R&D sheet metal manufacturing",
    "Prem Industries research and development",
  ],
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Research & Development | Industrial Innovation | Prem Industries", description: "Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal.", url: "/research-and-development", images: [{ url: "/home/Innovation.webp", alt: "Engineering workspace at Prem Industries India Limited" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Research & Development | Industrial Innovation | Prem Industries", description: "Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal.", images: ["/home/Innovation.webp"] },
};

export default function ResearchAndDevelopmentPage() {
  return (
    <>
      <SeoPageScripts
        route="/research-and-development"
        title="Research & Development | Industrial Innovation | Prem Industries"
        description="Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Research & Development", href: "/research-and-development" },
        ]}
        image="/home/Innovation.webp"
      />
      <RedesignedResearchDevelopmentPage />
    </>
  );
}
