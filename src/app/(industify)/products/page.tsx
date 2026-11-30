import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

import ProductsPage from "@/components/products/ProductsPage";

export function generateMetadata(): Metadata {
  return {
    title: "Products | Prem Industries",
    description:
      "Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components",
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
  return <ProductsPage />;
}
