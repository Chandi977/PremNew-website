import type { Metadata } from "next";

import AwardsPage from "@/components/awards/AwardsPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import { siteConfig } from "@/app/_shared/site";

const title = "Awards & Certifications | Prem Industries India Limited";
const description =
  "Explore client awards, industry recognitions and certified quality, environmental, food safety, packaging and EPR compliance credentials of Prem Industries India Limited.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${siteConfig.url}/awards`,
  },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/awards`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function AwardsRoutePage() {
  return (
    <>
      <SeoPageScripts
        route="/awards"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Awards & Certifications", href: "/awards" },
        ]}
        image="/awards/awards-banner.jpg"
      />
      <AwardsPage />
    </>
  );
}
