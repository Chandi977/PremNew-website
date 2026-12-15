import type { Metadata } from "next";

import AwardsPage from "@/components/features/AwardsPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const title = "Awards & Certifications | Prem Industries India Limited";
const description =
  "Explore client awards, industry recognitions and certified quality, environmental, food safety, packaging and EPR compliance credentials of Prem Industries India Limited.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://premindustries.in/awards",
  },
  openGraph: {
    title,
    description,
    url: "https://premindustries.in/awards",
    siteName: "Prem Industries India Limited",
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
        image="/awards/awards-banner.webp"
      />
      <AwardsPage />
    </>
  );
}

