import type { Metadata } from "next";

import { siteConfig } from "@/app/_shared/site";

import ProductsPage from "@/components/products/ProductsPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export function generateMetadata(): Metadata {
  return {
    title: "Products | Prem Industries",
    description:
      "Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components",
    keywords: [
      "products Prem Industries",
      "packaging products India",
      "sheet metal components",
      "injection moulded components",
      "processed steel products",
      "industrial products manufacturer India",
    ],
    alternates: { canonical: "/products" },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: "Products | Prem Industries",
      description:
        "Prem Industries manufactures packaging, sheet metal components, plastic injection moulding products and processed steel across vertically integrated facilities in North India.",
      url: "/products",
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: "Products | Prem Industries",
      description:
        "Prem Industries manufactures packaging, sheet metal components, plastic injection moulding products and processed steel across vertically integrated facilities in North India.",
    },
  };
}

export default function ProductsPageRoute() {
  return (
    <>
      <SeoPageScripts
        route="/products"
        title="Products | Prem Industries"
        description="Prem Industries manufactures packaging, sheet metal components, plastic injection moulding products and processed steel across vertically integrated facilities in North India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
        ]}
      />
      <ProductsPage />
    </>
  );
}
