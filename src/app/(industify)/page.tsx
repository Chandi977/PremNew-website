import type { Metadata } from "next";

import { HomePageSections } from "@/components/home/HomeSections";
import { originalMetadata } from "@/components/OriginalPage";

export const metadata: Metadata = {
  ...originalMetadata("/"),
  title: "Industrial Manufacturing Company in India | Prem Industries",
  description:
    "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing. A diversified manufacturing company serving B2B procurement teams, OEMs and industrial buyers with precision components, scalable production and engineering support.",
  alternates: { canonical: "/" },
  openGraph: {
    ...originalMetadata("/").openGraph,
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing.",
    url: "/",
  },
  twitter: {
    ...originalMetadata("/").twitter,
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing.",
  },
};

export default function Home() {
  return <HomePageSections />;
}
