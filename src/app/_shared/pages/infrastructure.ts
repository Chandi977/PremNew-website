// Infrastructure page: footprint figures, plant facts, shop-floor gallery and
// the documented investment timeline.

import { pdfCopy } from "@/app/_shared/pdf-copy";

export const infrastructurePageData = {
  hero: {
    lede:
      "Three specialised manufacturing units, a strong workforce and an integrated setup designed to deliver at industrial scale.",
  },
  footprint: {
    heading: "Manufacturing and warehousing at a glance",
    introSentenceStart: 2,
    stats: [
      { value: "4", label: "Documented manufacturing units", icon: "factory" },
      { value: "Uttar Pradesh", label: "Manufacturing region", icon: "location" },
    ],
  },
  plant: {
    heading: "A dedicated fabrication plant",
    copy: pdfCopy.sheetMetalInfrastructure,
    facts: [
      { label: "Site area", value: "22,000 sq. mt." },
      { label: "Built-up area", value: pdfCopy.sheetMetalFacility.builtUpArea },
      { label: "Power backup", value: pdfCopy.sheetMetalFacility.powerBackup },
    ],
    link: { label: "See our units", href: "/locations" },
    image: {
      src: "/sheetmetal/about.jpg",
      alt: "Aerial view of the Prem Industries India Limited manufacturing facility",
    },
  },
  equipment: {
    heading: "On the shop floor",
    copy: pdfCopy.sheetMetalToolRoom,
    galleryAriaLabel: "Machinery on the shop floor",
    gallery: [
      {
        label: "Shearing machine",
        src: "/sheetmetal/shearing-1.jpg",
        alt: "Shearing machine on the shop floor at Prem Industries India Limited",
        size: "large",
      },
      {
        label: "CTL machine",
        src: "/sheetmetal/ctl-1.jpg",
        alt: "CTL cut-to-length machine at Prem Industries India Limited",
      },
      {
        label: "Slitting machine",
        src: "/sheetmetal/slitting-1.jpg",
        alt: "Coil slitting machine at Prem Industries India Limited",
      },
      {
        label: "Press shop",
        src: "/sheetmetal/press-new.jpg",
        alt: "Press shop at Prem Industries India Limited",
        size: "press",
      },
    ],
    link: { label: "View machinery and equipment", href: "/machinery" },
  },
  expansion: {
    heading: "Expansion and investment",
    copy: pdfCopy.sheetMetalGreenfield,
    investment: { label: "Initial investment", value: "₹75 crore" },
    link: { label: "View the full roadmap", href: "/future-roadmap" },
    planHeading: "Documented expansion priorities",
    background: {
      src: "/sheetmetal/infrastructure/bg.jpg",
      alt: "Prem Industries manufacturing facility",
    },
    plan: [
      { period: "2023–2024", detail: "Sheet Metal Investment (₹175 crore)" },
      { period: "2023–2024", detail: "Retailing Business for Metal" },
      {
        period: "2024–2027",
        detail: "Plastic Injection Moulding (₹200 crore)",
      },
    ],
  },
} as const;

export function infrastructureFootprintIntro(lede: string): string {
  const sentences = lede
    .split(". ")
    .map((part) => `${part.replace(/\.$/, "")}.`)
    .filter(Boolean);

  return sentences.slice(infrastructurePageData.footprint.introSentenceStart).join(" ");
}
