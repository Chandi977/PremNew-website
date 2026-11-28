import type { Metadata } from "next";

import CoolersProductPage from "@/components/whatsnew/CoolersProductPage";

export const metadata: Metadata = {
  title: "OEM Air Cooler Manufacturer in India | Cooler Components | Prem Industries",
  description:
    "Prem Industries India Limited is expanding into the cooler and OEM segment, building on verified manufacturing capability in plastic injection moulding and sheet metal components for consumer-durable products. Positioned for appliance brands and OEM buyers needing injection-moulded cooler components or complete cooler program development.",
  alternates: {
    canonical: "https://premindustries.in/redirects/whatsnew/coolers",
  },
  openGraph: {
    title: "OEM Air Cooler Manufacturer in India | Cooler Components | Prem Industries",
    description:
      "Complete cooler component manufacturing under one roof with advanced injection moulding infrastructure from 160 to 3000 tons, supporting OEM air cooler programs.",
    url: "https://premindustries.in/redirects/whatsnew/coolers",
  },
};

export default function CoolersRedirectPage() {
  return <CoolersProductPage />;
}
