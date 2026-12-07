// Home page content: What's New, division cards, about snapshot and delivery model.

import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteUiCopy } from "@/app/_shared/site-ui-copy";

export type NewsCategoryId =
  | "all"
  | "new-launches"
  | "packaging"
  | "sheet-metal"
  | "injection-moulding"
  | "events";

export type NewsItem = {
  id: string;
  categoryLabel: string;
  categories: Exclude<NewsCategoryId, "all">[];
  title: string;
  description?: string;
  href: string;
  image: string;
  imageAlt: string;
  cta: string;
};

const ui = siteUiCopy.home;
const whatsNewUi = ui.whatsNew;

const packagingDivision = pdfCopy.divisions.find(
  (division) => division.id === "unit-3",
);
const sheetMetalDivision = pdfCopy.divisions.find(
  (division) => division.id === "unit-4",
);

if (!packagingDivision || !sheetMetalDivision) {
  throw new Error("PDF-backed What's New divisions were not found.");
}

const newsItems: NewsItem[] = [
  {
    id: "chimney-odm",
    categoryLabel: whatsNewUi.newLaunchLabel,
    categories: ["new-launches"],
    title: whatsNewUi.chimneyLaunchTitle,
    description: whatsNewUi.chimneyLaunchDescription,
    href: "/redirects/whatsnew/chimney",
    image: "/whatsnew/chimneys/1.jpeg",
    imageAlt: whatsNewUi.chimneyAlt,
    cta: whatsNewUi.viewUpdates,
  },
  {
    id: "coolers-oem",
    categoryLabel: whatsNewUi.newLaunchLabel,
    categories: ["new-launches"],
    title: whatsNewUi.coolersLaunchTitle,
    description: whatsNewUi.coolersLaunchDescription,
    href: "/redirects/whatsnew/coolers",
    image: "/whatsnew/coolers/cooler.jpeg",
    imageAlt: whatsNewUi.coolersAlt,
    cta: whatsNewUi.viewUpdates,
  },
  {
    id: "aahar-2026",
    categoryLabel: whatsNewUi.recentEventLabel,
    categories: ["events"],
    title: whatsNewUi.eventTitle,
    description: whatsNewUi.eventDescription,
    href: "/blogs/aahar-2026-delhi",
    image: "/aahar/AaharBanner2026.jpeg",
    imageAlt: whatsNewUi.eventAlt,
    cta: whatsNewUi.viewUpdates,
  },
  {
    id: "packaging",
    categoryLabel: packagingDivision.name,
    categories: ["packaging"],
    title: packagingDivision.title,
    description: packagingDivision.description,
    href: "/products/corrugated-boxes",
    image: "/home/sector-packagingsector.jpg",
    imageAlt: whatsNewUi.packagingAlt,
    cta: whatsNewUi.exploreProducts,
  },
  {
    id: "sheet-metal",
    categoryLabel: sheetMetalDivision.name,
    categories: ["sheet-metal"],
    title: sheetMetalDivision.title,
    description: sheetMetalDivision.description,
    href: "/sheet-metal-components",
    image: "/sheetmetal/infrastructure/1.jpg",
    imageAlt: whatsNewUi.sheetMetalAlt,
    cta: whatsNewUi.viewUpdates,
  },
  {
    id: "injection-moulding",
    categoryLabel: pdfCopy.futureExpansionHeading,
    categories: ["injection-moulding"],
    title: pdfCopy.injectionExpansion,
    href: "/injection-molding",
    image: "/injectionmolding/machinecut.jpg",
    imageAlt: whatsNewUi.injectionAlt,
    cta: whatsNewUi.viewUpdates,
  },
];

export const homePageData = {
  legacy: {
    principlesStartMarker: "<!-- Principles Modern -->",
    principlesEndMarker: "<!-- /Principles Modern -->",
    removedStartMarker: "<!-- About Section -->",
    removedEndMarker: "<!-- /Service Query Shortcode -->",
    deliveryStartMarker: "<!-- Service Section -->",
    deliveryEndMarker: "<!-- /Service Section -->",
  },
  divisionCards: ui.divisionCards,
  about: {
    heading: ui.aboutHeading,
    paragraphs: ui.aboutParagraphs,
    image: { src: "/about/about.jpg", alt: ui.aboutImageAlt },
    ariaLabel: ui.companySnapshot,
    stats: [
      { value: pdfCopy.established, label: ui.establishedLabel },
      { value: ui.footprintValue, label: ui.footprintLabel },
    ],
    actions: [
      { label: ui.ourCompany, href: "/about", className: "pm-primary-action" },
      {
        label: ui.ourCapabilities,
        href: "/infrastructure",
        className: "pm-secondary-action",
      },
    ],
  },
  whatsNew: {
    title: whatsNewUi.title,
    intro: pdfCopy.mission,
    filterLabel: whatsNewUi.filterLabel,
    showing: whatsNewUi.showing,
    update: whatsNewUi.update,
    updates: whatsNewUi.updates,
    empty: whatsNewUi.empty,
    categories: whatsNewUi.categories as {
      id: NewsCategoryId;
      label: string;
    }[],
    items: newsItems,
  },
  delivery: {
    heading: ui.deliveryModel,
    paragraphs: [pdfCopy.infrastructure, pdfCopy.sheetMetalInfrastructure],
    ariaLabel: ui.operationalCapabilities,
    capabilities: [
      pdfCopy.quality,
      pdfCopy.infrastructure,
      pdfCopy.sheetMetalToolRoom,
      pdfCopy.greenInitiative,
      pdfCopy.sustainability,
    ],
    requirementStudy: {
      number: "01",
      title: ui.qualityEcosystem,
      description: pdfCopy.mission,
      image: { src: "/sheetmetal/infrastructure/bg.jpg", alt: ui.deliveryImageAlt },
    },
    planning: {
      steps: [
        { number: "02", label: ui.manufacturingScale },
        { number: "03", label: ui.inHouseToolRoom },
      ],
      note: { number: "04", label: ui.greenInitiative },
      image: { src: "/sheetmetal/press-new.jpg", alt: ui.machineryAlt },
    },
    figure: {
      src: "/home/hero-packaging.jpg",
      alt: ui.packagingLineAlt,
    },
  },
} as const;
