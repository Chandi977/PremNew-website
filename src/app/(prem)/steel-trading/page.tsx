import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { infoPageMetadata } from "@/lib/info-pages";
import { pdfCopy } from "@/lib/pdf-copy";

export const metadata: Metadata = infoPageMetadata("/steel-trading");

export default function SteelTradingPage() {
  return (
    <BusinessDetailPage
      title="Steel Trading"
      image="/home/sector-steelsector.jpg"
      imageAlt="Steel sector at Prem Industries India Limited"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Steel Trading", href: "/steel-trading" },
      ]}
      paragraphs={[pdfCopy.trading]}
      features={pdfCopy.currentTradingProducts}
      cta={{
        title: "Steel Trading",
        text: "Discuss steel trading and supply with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      related={[
        {
          label: "Structural Steel",
          href: "/steel-trading/structural-steel",
        },
        {
          label: "Bars & Flats",
          href: "/steel-trading/bars-flats",
        },
        {
          label: "Plates & Sheets",
          href: "/steel-trading/plates-sheets",
        },
        {
          label: "Pipes & Hollow Sections",
          href: "/steel-trading/pipes-hollow-sections",
        },
        {
          label: "Coils / Processed Steel",
          href: "/steel-trading/coils-processed-steel",
        },
        {
          label: "Steel Trading Businesses",
          href: "/steel-trading/steel-trading-businesses",
        },
      ]}
      estimateText={pdfCopy.trading}
    />
  );
}
