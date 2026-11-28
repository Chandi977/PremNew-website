import type { Metadata } from "next";
import { OriginalPage, originalMetadata } from "@/components/OriginalPage";

export const metadata: Metadata = originalMetadata("/404-page");

export default function Page404() {
  return <OriginalPage route="/404-page" />;
}
