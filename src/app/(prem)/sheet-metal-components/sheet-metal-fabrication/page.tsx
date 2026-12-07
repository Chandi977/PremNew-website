import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const route = "/sheet-metal-components/sheet-metal-fabrication" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function SheetMetalFabricationPage() {
  const page = getInfoPage(route);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Businesses", href: "/products" },
    { label: "Sheet Metal", href: "/sheet-metal-components" },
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
        title: "Sheet Metal Fabrication",
        text: "Discuss sheet metal fabrication programmes with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      relatedHeading="More in Sheet Metal"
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
    </>
  );
}
