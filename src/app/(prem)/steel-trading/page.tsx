import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import { pdfCopy } from "@/app/_shared/pdf-copy";

export const metadata: Metadata = infoPageMetadata("/steel-trading");

export default function SteelTradingPage() {
  const page = getInfoPage("/steel-trading");
  const mediaBlocks = page.sections
    .filter((section) => "image" in section && section.image)
    .map((section) => {
      const s = section as { title: string; image: string; imageAlt: string };
      return {
        heading: s.title,
        image: s.image,
        imageAlt: s.imageAlt,
      };
    });

  return (
    <>
      <p className="product-seo-intro">As a steel trading India company, Prem Industries serves as a steel supplier Delhi NCR and OEM steel supply partner. We offer structural steel trading including MS angle supplier, MS channel supplier, and MS beam supplier products, along with GP sheet supplier, CR sheet supplier, and HR coil supplier capabilities. Our structural steel India range supports construction steel supplier and infrastructure steel Delhi NCR requirements, with MS round bar supplier, MS square bar supplier, MS flat supplier, and MS chequered plate supplier options. We supply GC sheet supplier, GP sheet supplier, CR sheet supplier, HR coil supplier, HR sheet supplier, and GPSP sheet supplier products for appliance steel sheet supplier needs. For hollow section requirements, we provide MS square pipe supplier, MS rectangular pipe supplier, MS round pipe supplier products as a structural pipe supplier and mechanical steel tube supplier. We also offer processed steel coils including GP coil supplier and HR coil supplier products, cut to length sheets, and slit coils supplier services as GP HR coil trader partners.</p>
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
      mediaBlocks={mediaBlocks}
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
    ></BusinessDetailPage>
    </>
  );
}
