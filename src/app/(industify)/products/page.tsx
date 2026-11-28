import type { Metadata } from "next";
import { OriginalPage, originalMetadata } from "@/components/OriginalPage";

export function generateMetadata(): Metadata {
  return originalMetadata("/products");
}

export default function ProductsPage() {
  return <OriginalPage route="/products" />;
}
