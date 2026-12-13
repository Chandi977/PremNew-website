import type { Metadata } from "next";

import LeadershipPage from "@/components/leadership/LeadershipPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const title = "Leadership | Prem Industries India Limited";
const description =
  "Meet the leadership team guiding Prem Industries India Limited — Vishal Goel, Alok Goel, Atul Nayar, Harendra Pratap Singh, Shri Prakash Singh, Kapil Kushwaha, Vishesh Bansal, and Anil Kumar Singh.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://premindustries.in/leadership",
  },
  openGraph: {
    title,
    description,
    url: "https://premindustries.in/leadership",
    siteName: "Prem Industries India Limited",
    type: "website",
  },
};

export default function LeadershipRoutePage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
        ]}
        image="/leadership/S_01.webp"
      />
      <LeadershipPage />
    </>
  );
}
