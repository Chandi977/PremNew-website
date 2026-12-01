import type { Metadata } from "next";
import { originalMetadata, staticParamsFor } from "@/components/OriginalPage";
import { PackagingSolutionsPage } from "@/components/products/PackagingSolutionsPage";
import { ProductDetailPage } from "@/components/products/ProductDetailPage";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return staticParamsFor("/products/");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return originalMetadata(`/products/${slug}`);
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  if (slug === "packaging-solutions") {
    return <PackagingSolutionsPage />;
  }
  return <ProductDetailPage slug={slug} />;
}
