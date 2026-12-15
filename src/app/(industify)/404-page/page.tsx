import type { Metadata } from "next";

import Page404 from "@/components/features/Page404";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "404 Page Not Found | Prem Industries",
  description: "The page you requested is not available.",
  keywords: ["Prem Industries India Limited", "industrial manufacturing India"],
  alternates: { canonical: "/404-page" },
  robots: { index: false, follow: false },
};

export default function Page404Route() {
  return (
    <>
      <SeoPageScripts
        route="/404-page"
        title="404 Page Not Found | Prem Industries"
        description="The page you requested is not available."
        breadcrumbs={[{ label: "Home", href: "/" }]}
      />
      <Page404 />
    </>
  );
}

