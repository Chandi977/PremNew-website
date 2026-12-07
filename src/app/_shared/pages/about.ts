// About page: legacy splice markers, company scale and mission overview.

import { pdfCopy } from "@/app/_shared/pdf-copy";

export const aboutPageData = {
  legacy: {
    startMarker: "<!-- About Section -->",
    endMarker: "<!-- /About Section -->",
    imageReplacement: {
      from: "/img/about/right.jpg",
      to: "/sheetmetal/press-new.jpg",
    },
  },
  overview: {
    ariaLabel: "Company scale",
    heading: pdfCopy.mission,
    paragraphs: [pdfCopy.infrastructure, pdfCopy.about[3]],
    stats: [
      { value: "4", label: "Documented Units" },
      { value: "Uttar Pradesh", label: "Manufacturing Region" },
    ],
    vision: { heading: "Our Vision", copy: pdfCopy.vision },
    image: {
      src: "/sheetmetal/about.jpg",
      alt: "Aerial view of Prem Industries India Limited manufacturing unit with solar rooftop",
    },
  },
} as const;
