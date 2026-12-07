// Injection moulding hub: FAQ content and SEO metadata.

import type { Metadata } from "next";

import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteConfig } from "@/app/_shared/site";
import { siteUiCopy } from "@/app/_shared/site-ui-copy";

const ui = siteUiCopy.injection;

const establishedAnswer = `${pdfCopy.about[0].split(". ")[0]}.`;
const faqAnswers = [
  pdfCopy.injectionExpansion,
  establishedAnswer,
  pdfCopy.infrastructure,
  `${pdfCopy.greenInitiative} ${pdfCopy.roadmap.slice(0, 3).join(" ")}`,
  `${ui.phoneLabel}: ${pdfCopy.phone}. ${ui.websiteLabel}: ${pdfCopy.website}.`,
];

export const injectionMoldingPageData = {
  faq: {
    title: ui.faqTitle,
    intro: pdfCopy.injectionExpansion,
    items: ui.faqQuestions.map((question, index) => ({
      question,
      answer: faqAnswers[index] ?? "",
    })),
  },
} as const;

const title =
  "Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries";
const description =
  "Prem Industries India Limited's injection moulding division is designed for OEM, appliance, industrial and repeat plastic-component programs. Its machine range spans 160 to 3000 tons, supporting consumer durables, logistics and material-handling products, industrial components and customer-specific moulded parts. The capability includes mould design, DFM support, tool engineering and secondary operations for repeatable, scalable plastic component manufacturing.";
const image = "/injectionmolding/injection.webp";

export const injectionMoldingMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/injection-molding" },
  keywords: [
    "Injection Moulding Manufacturer in India",
    "Plastic Injection Moulding Manufacturer in India",
    "Injection Molding Company in India",
    "OEM Plastic Components Manufacturer in India",
    "Plastic Injection Moulding for OEM Components",
    "Custom Injection Moulding Manufacturer India",
    "Custom industrial plastic parts manufacturer",
    "Plastic Moulded Components Manufacturer",
    "Appliance plastic components manufacturer India",
    "Injection moulding for consumer appliances",
    "Home appliance injection moulding company",
    "Automotive injection moulding manufacturer India",
    "OEM automotive plastic parts manufacturer",
    "Automotive Plastic Components Manufacturer",
    "Industrial Plastic Components Manufacturer",
    "Plastic industrial parts manufacturer India",
    "Injection moulded industrial components",
    "Injection moulding manufacturer in Ghaziabad",
    "Injection moulding manufacturer in Greater Noida",
    "Plastic moulding company in Delhi NCR",
    "OEM plastic components manufacturer in Delhi NCR",
    "Plastic pallets manufacturer India",
    "Plastic storage bins manufacturer India",
    "Industrial packaging plastic parts manufacturer",
    "Plastic packaging components manufacturer",
    "3000 Ton Injection Moulding Manufacturer India",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/injection-molding",
    images: [{ url: image, width: 1200, height: 630, alt: title }],
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};
