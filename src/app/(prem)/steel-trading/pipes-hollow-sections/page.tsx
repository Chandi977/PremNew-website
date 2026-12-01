import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/steel-trading/pipes-hollow-sections" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function PipesHollowSectionsPage() {
  const page = getInfoPage(route);

  return (
    <ProductDetailView
      title={page.title}
      image={page.heroImage}
      imageAlt={page.heroImageAlt}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Steel Trading", href: "/steel-trading" },
        { label: page.title, href: route },
      ]}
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
        title: "Pipes & Hollow Sections",
        text: "Discuss MS pipes and hollow sections supply with Prem Industries India Limited.",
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
          label: "Bars & Flats",
          href: "/steel-trading/bars-flats",
        },
        {
          label: "Plates & Sheets",
          href: "/steel-trading/plates-sheets",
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
  );
}
