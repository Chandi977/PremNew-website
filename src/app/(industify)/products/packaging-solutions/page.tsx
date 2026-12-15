import type { Metadata } from "next";

import { PackagingSolutionsPage } from "@/components/features/PackagingSolutionsPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Packaging Manufacturer in India | Custom Packaging Solutions | Prem Industries",
  description: "Prem Industries India Limited provides packaging solutions for businesses that need dependable production, repeat ordering and a broad choice of formats from one manufacturing partner. The company's established packaging portfolio includes corrugated boxes, offset-printed and folding cartons, flexible packaging, rigid boxes, paper bags, labels, tapes and specialised packaging formats. Its packaging business serves commercial requirements across FMCG, retail, e-commerce, food, personal care, industrial and related applications.",
  keywords: [
  "packaging manufacturer India",
  "custom packaging solutions India",
  "corrugated boxes manufacturer India",
  "flexible packaging manufacturer India",
  "rigid boxes India",
  "packaging tape manufacturer",
  "label manufacturer in India",
  "retort pouch manufacturer",
  "food packaging manufacturer in India",
  "ecommerce packaging manufacturer",
  "Prem Industries packaging"
],
  alternates: { canonical: "/products/packaging-solutions" },
};

export default function PackagingSolutionsRoute() {
  return (
    <>
      <SeoPageScripts
        route="/products/packaging-solutions"
        title="Packaging Manufacturer in India | Custom Packaging Solutions | Prem Industries"
        description="Prem Industries India Limited provides packaging solutions for businesses that need dependable production, repeat ordering and a broad choice of formats from one manufacturing partner. The company's established packaging portfolio includes corrugated boxes, offset-printed and folding cartons, flexible packaging, rigid boxes, paper bags, labels, tapes and specialised packaging formats. Its packaging business serves commercial requirements across FMCG, retail, e-commerce, food, personal care, industrial and related applications."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Packaging Solutions", href: "/products/packaging-solutions" },
        ]}
        image="/injectionmolding/injection.webp"
      />
      <p className="product-seo-intro">
        As a packaging manufacturer India trust, Prem Industries provides packaging manufacturer solutions including corrugated boxes India products, flexible packaging India options, rigid boxes India designs, packaging tape manufacturer supplies, label manufacturer in India capabilities, retort pouch manufacturer products, food packaging manufacturer India offerings, luxury packaging manufacturer finishes, commercial printing solutions services, electronics packaging manufacture capabilities, FMCG packaging manufacturer expertise, healthcare packaging manufacturer compliance, and ecommerce packaging manufacturer support across Delhi NCR and North India.
      </p>
      <PackagingSolutionsPage />
    </>
  );
}

