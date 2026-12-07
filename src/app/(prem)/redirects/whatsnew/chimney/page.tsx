import type { Metadata } from "next";

import ChimneyProductPage from "@/components/whatsnew/ChimneyProductPage";

export const metadata: Metadata = {
  title: "Kitchen Chimney Manufacturer in India | OEM & ODM | Prem Industries",
  description:
    "Prem Industries India Limited is expanding into kitchen chimney and ODM programs, building on its sheet metal fabrication, injection moulding and industrial manufacturing experience. Positioned for brands, distributors, retailers and OEM/ODM buyers seeking modern kitchen chimney manufacturing under their own brand.",
  keywords: [
    "Modern Chimney manufacturers in India",
    "Buy smart Kitchen Chimney in India",
    "Top Chimney manufacturers in India",
    "Best kitchen chimney in India",
    "chimney for modular kitchen",
    "OEM kitchen chimney supplier",
  ],
  alternates: {
    canonical: "https://premindustries.in/redirects/whatsnew/chimney",
  },
  openGraph: {
    title:
      "Kitchen Chimney Manufacturer in India | OEM & ODM | Prem Industries",
    description:
      "Prem Industries brings established sheet metal, injection moulding and packaging capabilities into its expanding appliance-manufacturing platform for kitchen chimney OEM and ODM programs — modern chimney manufacturers in India, top chimney manufacturers in India, and the best kitchen chimney in India for modular kitchens.",
    url: "https://premindustries.in/redirects/whatsnew/chimney",
  },
  twitter: {
    title:
      "Kitchen Chimney Manufacturer in India | OEM & ODM | Prem Industries",
    description:
      "Prem Industries is a modern kitchen chimney manufacturer in India and OEM kitchen chimney supplier offering smart kitchen chimneys for modular kitchens.",
  },
};

// This page renders client components that use unstable values (e.g. Math.random)
// from dependency libraries during prerender. Force dynamic rendering.
export const dynamic = "force-dynamic";

export default function ChimneyRedirectPage() {
  return (
    <>
      <p className="product-seo-intro">Prem Industries India Limited is expanding into kitchen chimney and ODM programs as Modern Chimney manufacturers in India. We help you Buy smart Kitchen Chimney in India through our Top Chimney manufacturers in India capabilities, offering the Best kitchen chimney in India options. We provide chimney for modular kitchen solutions as OEM kitchen chimney supplier partners for brands, distributors, retailers and OEM/ODM buyers seeking modern kitchen chimney manufacturing under their own brand.</p>
      <ChimneyProductPage />
    </>
  );
}
