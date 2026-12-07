// Sheet metal components page: hero cards, machinery, infrastructure links,
// client list, FAQ content and SEO metadata.

import type { Metadata } from "next";

import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteConfig } from "@/app/_shared/site";
import { siteUiCopy } from "@/app/_shared/site-ui-copy";

const ui = siteUiCopy.sheetMetal;
const sheetMetalDetail = pdfCopy.divisions[3].detail;

export const sheetMetalPageData = {
  hero: {
    video: "/sheetmetal/Comp%201_1.mp4",
    image: { src: "/sheetmetal/press-new.jpg", alt: ui.heroAlt },
    eyebrow: ui.heroEyebrow,
    titleLines: [ui.heroTitleLine1, ui.heroTitleLine2],
    lead: pdfCopy.sheetMetalIntro,
    sublead: pdfCopy.sheetMetalInfrastructure,
    cta: { label: ui.quoteCta, href: "/contact" },
    featureCards: [
      {
        title: ui.featureCardTitles[0],
        text: pdfCopy.sheetMetalIntro,
        image: "/sheetmetal/press-new.jpg",
      },
      {
        title: ui.featureCardTitles[1],
        text: pdfCopy.sheetMetalInfrastructure,
        image: "/sheetmetal/weld.jpg",
      },
      {
        title: ui.featureCardTitles[2],
        text: pdfCopy.sheetMetalToolRoom,
        image: "/sheetmetal/tool.jpg",
      },
    ],
    quickPills: ui.quickPills,
    applications: {
      heading: ui.applicationsHeading,
      copy: pdfCopy.sheetMetalInfrastructure,
      cards: [
        {
          title: ui.applicationTitles[0],
          text: pdfCopy.sheetMetalPlantMachinery[0],
          image: "/sheetmetal/infrastructure/1.jpg",
        },
        {
          title: ui.applicationTitles[1],
          text: pdfCopy.sheetMetalPlantMachinery[1],
          image: "/sheetmetal/infrastructure/2.jpg",
        },
        {
          title: ui.applicationTitles[2],
          text: pdfCopy.sheetMetalPlantMachinery[2],
          image: "/sheetmetal/infrastructure/3.jpg",
        },
        {
          title: ui.applicationTitles[3],
          text: pdfCopy.pressShop[1],
          image: "/sheetmetal/infrastructure/5.jpg",
        },
      ],
    },
  },
  infrastructure: {
    heading: ui.infrastructureHeading,
    paragraphs: [pdfCopy.sheetMetalInfrastructure, pdfCopy.pressShop[1]],
    cards: [
      {
        title: ui.applicationTitles[0],
        text: pdfCopy.sheetMetalPlantMachinery[0],
        icon: "spark",
      },
      {
        title: ui.applicationTitles[1],
        text: pdfCopy.sheetMetalPlantMachinery[1],
        icon: "check",
      },
      {
        title: ui.applicationTitles[2],
        text: pdfCopy.sheetMetalPlantMachinery[2],
        icon: "shield",
      },
      {
        title: ui.applicationTitles[3],
        text: pdfCopy.pressShop[1],
        icon: "bolt",
      },
    ],
    links: [
      {
        id: "shearing",
        img: "/sheetmetal/infrastructure/1.jpg",
        category: "/shearing-machine",
        location: "Shearing Machine",
        client: "Read More >",
        index: "01",
      },
      {
        id: "ctl",
        img: "/sheetmetal/infrastructure/2.jpg",
        category: "/ctl-machine",
        location: "CTL Machine",
        client: "Read More >",
        index: "02",
      },
      {
        id: "slitting",
        img: "/sheetmetal/infrastructure/3.jpg",
        category: "/slitting-machine",
        location: "Slitting Machine",
        client: "Read More >",
        index: "03",
      },
      {
        id: "press-shop",
        img: "/sheetmetal/infrastructure/5.jpg",
        category: "/press-shop",
        location: "Press Shop",
        client: "Read More >",
        index: "04",
      },
    ],
    image: { src: "/sheetmetal/5.jpg.jpeg", alt: ui.infrastructureMainAlt },
    gallery: {
      ariaLabel: ui.galleryAriaLabel,
      images: [
        "/sheetmetal/ctl-1.jpg",
        "/sheetmetal/shearing-1.jpg",
        "/sheetmetal/slitting-1.jpg",
        "/sheetmetal/best.jpg",
        "/sheetmetal/1.png",
        "/sheetmetal/2.png",
        "/sheetmetal/3.png",
        "/sheetmetal/6.jpg.jpeg",
        "/sheetmetal/7.jpg.jpeg",
        "/sheetmetal/8.jpg.jpeg",
        "/sheetmetal/98.jpg.jpeg",
        "/sheetmetal/infrastructure/4.jpg",
      ].map((src, index) => ({ src, alt: ui.infrastructureAlts[index] })),
    },
  },
  clients: {
    heading: ui.clientsHeading,
    detail: sheetMetalDetail,
    columns: [
      ["JSW", "POSCO", "AM/NS", "TATA"].filter((brand) =>
        sheetMetalDetail.includes(brand),
      ),
    ],
  },
  faq: {
    title: ui.faqTitle,
    intro: ui.faqIntro,
    items: ui.faqQuestions.map((question, index) => ({
      question,
      answer:
        [
          pdfCopy.sheetMetalIntro,
          pdfCopy.sheetMetalInfrastructure,
          pdfCopy.sheetMetalToolRoom,
          pdfCopy.sheetMetalPlantMachinery.join(" "),
          pdfCopy.sheetMetalUnit?.address ?? "",
        ][index] ?? "",
    })),
  },
} as const;

const title =
  "Sheet Metal Components Manufacturer in India | Prem Industries";
const description =
  "Prem Industries India Limited is a sheet metal components manufacturer in India, delivering precision sheet metal fabrication and OEM sheet metal components for automotive, appliance, construction, electronics and industrial applications. Its integrated workflow spans steel-coil handling, cutting, blanking, punching, bending, forming and deep drawing through a mechanical and hydraulic press shop, supporting high-volume repeat production with dimensional accuracy and consistent quality.";
const image = "/sheetmetal/press-new.jpg";

export const sheetMetalMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/sheet-metal-components" },
  keywords: [
    "Sheet Metal Components Manufacturer in India",
    "Precision Sheet Metal Components Manufacturer",
    "Custom Sheet Metal Components Manufacturer",
    "OEM Sheet Metal Components Manufacturer",
    "Pressed Sheet Metal Components Manufacturer",
    "Sheet Metal Fabrication Delhi NCR",
    "Sheet metal parts manufacturer in Delhi NCR",
    "OEM sheet metal supplier in Delhi NCR",
    "Automotive Sheet Metal Components Manufacturer",
    "Appliance Sheet Metal Parts Manufacturer",
    "Appliance sheet metal parts manufacturer",
    "Sheet metal parts for consumer appliances",
    "Electronics Sheet Metal Enclosure Manufacturer",
    "Sheet metal housing for electronics",
    "Custom electronics enclosure manufacturer",
    "Construction Sheet Metal Components Manufacturer",
    "Industrial Sheet Metal Components Manufacturer",
    "Heavy duty sheet metal components",
    "Custom industrial sheet metal parts",
    "Industrial equipment sheet metal manufacturer",
    "Sheet metal press shop services",
    "Precision sheet metal fabrication",
    "Custom sheet metal manufacturing",
    "Sheet metal parts manufacturer",
  ],
  openGraph: {
    type: "website",
    siteName: pdfCopy.name,
    title,
    description,
    url: "/sheet-metal-components",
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
