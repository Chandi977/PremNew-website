// Quality page: process narrative, documented priorities, control blocks and
// SEO metadata.

import type { Metadata } from "next";

import { infoPageMetadata, type InfoRoute } from "@/app/_shared/info-pages";
import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteConfig } from "@/app/_shared/site";

const priorityDescriptions: Record<string, string> = {
  "Stringent Quality Checks":
    "Inspection at defined manufacturing stages to verify product dimensions, performance and applicable specifications.",
  "Customer Feedback Integration":
    "Incorporating customer feedback into product development, quality improvements and service delivery.",
  "Compliance Standards":
    "Following applicable industry standards, customer requirements and documented quality procedures.",
  "Continuous Improvement":
    "Reviewing manufacturing processes and quality performance to identify opportunities for improvement.",
  "Training and Development":
    "Developing employee skills and quality awareness to support manufacturing excellence.",
};

export const qualityPageData = {
  heroCopy:
    "Our approach to quality combines process control, inspection, testing and continuous improvement to deliver reliable packaging and manufacturing solutions that meet customer requirements.",
  processCopy:
    "At Prem Industries, quality is an integral part of our manufacturing approach. Our production infrastructure, internal testing facilities and experienced teams support consistent quality across packaging, sheet metal fabrication and injection moulding operations. Through systematic inspection, process monitoring and continuous improvement, we focus on meeting customer specifications and maintaining product reliability throughout the manufacturing process.",
  prioritiesCopy:
    "Our quality approach focuses on structured inspection, customer requirements, process improvement and workforce development to support consistent manufacturing performance.",
  controlsCopy:
    "A systematic approach to material inspection, manufacturing process control and finished product verification supports consistent quality across our operations.",
  headings: {
    process: "Quality built into the process",
    priorities: "Documented quality priorities",
    controls: "Inspection, testing and compliance",
  },
  processImage: {
    src: "/sheetmetal/press-new.jpg",
    alt: "Press shop production line at Prem Industries India Limited",
  },
  priorities: pdfCopy.qualityPolicies.map((label) => ({
    label,
    description: priorityDescriptions[label] ?? "",
  })),
  controlBlocks: [
    {
      number: "01.",
      title: "Process Control",
      src: "/quality/process-control.jpg",
      alt: "Engineer in safety equipment reviewing production details beside industrial machinery",
      copy: "Monitoring manufacturing processes and production parameters to maintain consistent output and product quality.",
    },
    {
      number: "02.",
      title: "Material Inspection",
      src: "/quality/material-inspection.jpg",
      alt: "Worker measuring a steel component with a digital caliper in an industrial workshop",
      copy: "Evaluating incoming materials against applicable specifications, surface quality and production requirements.",
    },
    {
      number: "03.",
      title: "In-process Testing",
      src: "/quality/in-process-testing.jpg",
      alt: "Digital caliper measuring a precision-engineered metal component",
      copy: "Performing stage-wise inspection and testing to identify deviations and verify product requirements during manufacturing.",
    },
    {
      number: "04.",
      title: "Final Dispatch Approval",
      src: "/quality/dispatch-approval.jpg",
      alt: "Worker inspecting a finished sheet for surface quality before dispatch",
      copy: "Conducting final verification against customer requirements before products are released for delivery.",
    },
  ],
  relatedLinks: [
    { label: "Infrastructure", href: "/infrastructure" },
    {
      label: "Manufacturing capabilities",
      href: "/industrial-manufacturing-services",
    },
    { label: "Business divisions", href: "/about/prem-group" },
  ],
  relatedAriaLabel: "Related company information",
} as const;

const route = "/quality" as const satisfies InfoRoute;
const baseMetadata = infoPageMetadata(route);
const title = "Quality Assurance & Manufacturing Excellence | Prem Industries";
const description =
  "Explore Prem Industries' approach to quality assurance, manufacturing process control, material inspection, product testing and continuous improvement.";

export const qualityMetadata: Metadata = {
  ...baseMetadata,
  title,
  description,
  openGraph: {
    ...baseMetadata.openGraph,
    title,
    description,
  },
  twitter: {
    ...baseMetadata.twitter,
    title,
    description,
  },
};

export const qualityBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteConfig.url}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Capabilities",
      item: `${siteConfig.url}/infrastructure`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Quality & Compliance",
      item: `${siteConfig.url}/quality`,
    },
  ],
} as const;
