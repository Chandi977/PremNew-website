import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/sheet-metal-components/sheet-metal-fabrication" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function SheetMetalFabricationPage() {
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
        { label: "Sheet Metal", href: "/sheet-metal-components" },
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
        title: "Sheet Metal Fabrication",
        text: "Discuss sheet metal fabrication programmes with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      related={[
        {
          label: "Sheet Metal Components",
          href: "/sheet-metal-components",
        },
        {
          label: "Press Shop Services",
          href: "/services/press-shop-services",
        },
        {
          label: "Coil Slitting",
          href: "/services/coil-slitting",
        },
        {
          label: "Custom Injection Moulding",
          href: "/injection-molding/custom-injection-moulding",
        },
        {
          label: "Mould Design & Engineering",
          href: "/services/mould-design-and-development",
        },
        {
          label: "Secondary Operations",
          href: "/services/secondary-operations",
        },
      ]}
    />
  );
}
