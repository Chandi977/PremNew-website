import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const route = "/steel-trading/bars-flats" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function BarsFlatsPage() {
  const page = getInfoPage(route);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Businesses", href: "/products" },
    { label: "Steel Trading", href: "/steel-trading" },
    { label: page.title, href: route },
  ];

  return (
    <>
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={breadcrumbItems}
        image={page.heroImage}
      />
      <ProductDetailView
        title={page.title}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        breadcrumbs={breadcrumbItems}
      paragraphs={[
        page.lede,
        ...page.sections
          .filter((section) => section.kind === "prose")
          .flatMap((section) => (section as { paragraphs: string[] }).paragraphs),
      ]}
      features={page.sections
        .filter((section) => section.kind === "list")
        .flatMap((section) =>
          (section as { items: { label: string }[] }).items.map((item) => item.label),
        )}
      cta={{
        title: "Bars & Flats",
        text: "Discuss MS bars and flats supply with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      relatedHeading="More in Steel Trading"
      related={[
        {
          label: "Steel Trading",
          href: "/steel-trading",
        },
        {
          label: "Structural Steel",
          href: "/steel-trading/structural-steel",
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
    />
    <p className="product-seo-intro">We supply MS round bar supplier products, MS square bar supplier options, MS flat supplier materials, and MS chequered plate supplier grades for engineering steel supplier and steel bars flats India applications. As MS bar trader Delhi NCR partners, we support general engineering and manufacturing requirements across multiple sizes and grades.</p>
    </>
  );
}
