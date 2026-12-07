import type { Metadata } from "next";

import CoolersProductPage from "@/components/whatsnew/CoolersProductPage";

export const metadata: Metadata = {
  title: "OEM Air Cooler Manufacturer in India | Cooler Components | Prem Industries",
  description:
    "Prem Industries India Limited is expanding into the cooler and OEM segment, building on verified manufacturing capability in plastic injection moulding and sheet metal components for consumer-durable products. Positioned for appliance brands and OEM buyers needing injection-moulded cooler components or complete cooler program development.",
  keywords: [
    "Injection Moulded Cooler Components Manufacturer",
    "OEM air cooler manufacturer in India",
    "plastic cooler body manufacturer",
    "custom injection moulding for air coolers",
    "injection moulding manufacturer in Ghaziabad",
    "plastic moulding company in Delhi NCR",
  ],
  alternates: {
    canonical: "https://premindustries.in/redirects/whatsnew/coolers",
  },
  openGraph: {
    title: "OEM Air Cooler Manufacturer in India | Cooler Components | Prem Industries",
    description:
      "Complete cooler component manufacturing under one roof with advanced injection moulding infrastructure from 160 to 3000 tons, supporting OEM air cooler programs — injection moulded cooler components manufacturer, plastic cooler body manufacturer, and custom injection moulding for air coolers in India.",
    url: "https://premindustries.in/redirects/whatsnew/coolers",
  },
  twitter: {
    title: "OEM Air Cooler Manufacturer in India | Cooler Components | Prem Industries",
    description:
      "Prem Industries is an injection moulding manufacturer in Ghaziabad and plastic moulding company in Delhi NCR, offering OEM air cooler manufacturing and plastic cooler body production.",
  },
};

export default function CoolersRedirectPage() {
  return (
    <>
      <p className="product-seo-intro">Prem Industries India Limited is expanding into the cooler and OEM segment as Injection Moulded Cooler Components Manufacturer and OEM air cooler manufacturer in India. We serve as plastic cooler body manufacturer partners offering custom injection moulding for air coolers programs. Our injection moulding manufacturer in Ghaziabad and plastic moulding company in Delhi NCR capabilities support complete cooler program development for appliance brands and OEM buyers needing injection-moulded cooler components.</p>
      <CoolersProductPage />
    </>
  );
}
