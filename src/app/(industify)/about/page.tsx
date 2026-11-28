import type { Metadata } from "next";

import { AboutPageSections } from "@/components/about/AboutSections";
import { originalMetadata } from "@/components/OriginalPage";

export const metadata: Metadata = {
  ...originalMetadata("/about"),
  title: "About Prem Industries India Limited | Company Profile",
  description:
    "About Prem Industries India Limited: established in 1966, a diversified manufacturing company and Indian manufacturing group with expertise in packaging, sheet metal fabrication, injection moulding, steel processing and OEM manufacturing. Explore our company profile, manufacturing legacy, capabilities and leadership.",
  alternates: { canonical: "/about" },
  openGraph: {
    ...originalMetadata("/about").openGraph,
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1966, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
    url: "/about",
  },
  twitter: {
    ...originalMetadata("/about").twitter,
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1966, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
  },
};

export default function AboutPage() {
  return <AboutPageSections />;
}
