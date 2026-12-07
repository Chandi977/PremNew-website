// Research & Development page content, hero props, SEO metadata and breadcrumb.

import type { Metadata } from "next";

import { siteConfig } from "@/app/_shared/site";

export const researchDevelopmentPageData = {
  hero: {
    title: "Research and Development",
    lede: "Innovating materials, designs and processes to create sustainable, efficient and high-performance manufacturing solutions.",
    image: {
      src: "/home/Innovation.jpg",
      alt: "Engineering workspace at Prem Industries India Limited",
    },
  },
  overview: {
    heading: "Driving innovation in packaging and manufacturing",
    copy: "At Prem Industries, our approach to research and development brings together material selection, product engineering and manufacturing expertise to develop functional, reliable and resource-efficient solutions. By understanding evolving customer requirements and manufacturing challenges, we focus on improving product performance, material utilisation and production efficiency across packaging, injection moulding and sheet metal applications.",
    image: {
      src: "/about/about.jpg",
      alt: "Engineers working on packaging design at Prem Industries India Limited",
    },
  },
  focusAreas: [
    {
      title: "Product Development",
      description:
        "Designing and developing packaging solutions and industrial components aligned with customer requirements, functional performance and manufacturability.",
      icon: "/svg/service/design.svg",
    },
    {
      title: "Material Innovation",
      description:
        "Exploring suitable materials, improved material combinations and resource-efficient alternatives to enhance product performance.",
      icon: "/svg/service/design.svg",
    },
    {
      title: "Process Optimisation",
      description:
        "Improving manufacturing processes, production efficiency, material utilisation and consistency through engineering-led development.",
      icon: "/svg/service/measuring-tape.svg",
    },
    {
      title: "Sustainable Solutions",
      description:
        "Exploring lightweight designs, recyclable materials, waste reduction and responsible manufacturing approaches.",
      icon: "/svg/service/dumper.svg",
    },
  ],
  infrastructure: {
    heading: "Our R&D infrastructure",
    copy: "Our engineering and manufacturing infrastructure supports product development, process trials and performance evaluation, helping translate customer requirements into practical manufacturing solutions.",
    image: {
      src: "/sheetmetal/tool.jpg",
      alt: "R&D engineering workstation with CAD display and prototyping equipment at Prem Industries India Limited",
    },
    capabilities: [
      "Product design and development",
      "Prototype development",
      "Material and component evaluation",
      "Process trials and validation",
      "Design for manufacturability (DFM)",
      "Tool and mould development",
      "Material and cost optimisation",
    ],
  },
  process: {
    heading: "From idea to production",
    description:
      "A structured and collaborative development approach that translates customer requirements into manufacturable, reliable and scalable industrial solutions.",
    stages: [
      {
        stage: "01",
        title: "Concept & Design",
        description:
          "Understanding customer requirements, defining product specifications and developing initial engineering concepts.",
        image: "/img/products/variable-depth-box.jpg",
        imageAlt:
          "Technical drawings and CAD sketches for packaging design at Prem Industries India Limited",
      },
      {
        stage: "02",
        title: "Prototype Development",
        description:
          "Developing initial samples or prototypes to evaluate product geometry, functionality and manufacturing feasibility.",
        image: "/img/products/bubble-pouch.jpg",
        imageAlt: "Prototype packaging product at Prem Industries India Limited",
      },
      {
        stage: "03",
        title: "Testing & Validation",
        description:
          "Evaluating product performance, dimensions, material suitability and applicable customer requirements.",
        image: "/quality/material-inspection.jpg",
        imageAlt:
          "Material inspection and quality testing at Prem Industries India Limited",
      },
      {
        stage: "04",
        title: "Process Scale-up",
        description:
          "Refining manufacturing parameters, tooling and production methods for repeatable manufacturing.",
        image: "/injectionmolding/machinecut.jpg",
        imageAlt: "Injection moulding production line at Prem Industries India Limited",
      },
      {
        stage: "05",
        title: "Commercial Production",
        description:
          "Transitioning approved product designs into manufacturing and delivery.",
        image: "/img/products/corrugated-boxes.jpg",
        imageAlt: "Finished corrugated packaging products at Prem Industries India Limited",
      },
    ],
  },
  businesses: {
    heading: "Innovation across our businesses",
    items: [
      {
        business: "Packaging",
        focus: [
          "Structural packaging design",
          "Material and GSM optimisation",
          "Protective packaging development",
          "Packaging strength and performance",
          "Sustainable packaging alternatives",
        ],
        image: "/img/products/offset-printed-cartons-folding-cartons.jpg",
        imageAlt: "Corrugated boxes and packaging solutions at Prem Industries India Limited",
        link: "/products/packaging-solutions",
      },
      {
        business: "Injection Moulding",
        focus: [
          "Product and mould development",
          "Component design optimisation",
          "Polymer material selection",
          "Lightweight product engineering",
          "Manufacturing process efficiency",
        ],
        image: "/img/products/home-cooler.jpeg",
        imageAlt:
          "Injection moulded components for cooler products at Prem Industries India Limited",
        link: "/injection-molding",
      },
      {
        business: "Sheet Metal & Components",
        focus: [
          "Precision component development",
          "Tool and die engineering",
          "Material utilisation",
          "Fabrication process optimisation",
          "Design for assembly and manufacturability",
        ],
        image: "/img/products/sheet-fabrication.jpg",
        imageAlt: "Sheet metal fabrications at Prem Industries India Limited",
        link: "/sheet-metal-components",
      },
    ],
  },
  closing: {
    heading: "Innovation that creates real value",
    ariaLabel: "Innovation that creates real value",
    copy: "Our focus on research, engineering and continuous improvement supports the development of stronger, more efficient and resource-conscious solutions across packaging and industrial manufacturing.",
    cta: { label: "Explore our businesses →", href: "/packaging" },
    image: {
      src: "/about/banner.jpg",
      alt: "Prem Industries manufacturing facility exterior",
    },
  },
} as const;

const title =
  "Research & Development | Industrial Innovation | Prem Industries";
const description =
  "Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal.";

export const researchDevelopmentMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/research-and-development" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/research-and-development",
    images: [
      {
        url: researchDevelopmentPageData.hero.image.src,
        alt: researchDevelopmentPageData.hero.image.alt,
      },
    ],
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [researchDevelopmentPageData.hero.image.src],
  },
};

export const researchDevelopmentBreadcrumb = {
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
      name: "Research & Development",
      item: `${siteConfig.url}/research-and-development`,
    },
  ],
} as const;
