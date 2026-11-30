import type { Metadata } from "next";

import { originalMetadata } from "@/components/OriginalPage";

import Page404 from "@/components/errors/Page404";

export const metadata: Metadata = {
  ...originalMetadata("/404-page"),
  title: "404 Page Not Found | Prem Industries",
  description: "The page you requested is not available.",
  alternates: { canonical: "/404-page" },
  robots: { index: false, follow: false },
};

export default function Page404Route() {
  return <Page404 />;
}
