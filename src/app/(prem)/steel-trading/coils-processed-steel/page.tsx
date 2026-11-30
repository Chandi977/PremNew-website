import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/steel-trading/coils-processed-steel" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function CoilsProcessedSteelPage() {
  const page = getInfoPage(route);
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
    <BusinessDetailPage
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
      mediaBlocks={mediaBlocks}
      cta={{
        title: "Coils / Processed Steel",
        text: "Discuss processed steel coils supply with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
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
          label: "Pipes & Hollow Sections",
          href: "/steel-trading/pipes-hollow-sections",
        },
        {
          label: "Steel Trading Businesses",
          href: "/steel-trading/steel-trading-businesses",
        },
      ]}
    />
  );
}
