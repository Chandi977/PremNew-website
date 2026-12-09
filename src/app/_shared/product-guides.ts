import catalog from "@/app/_shared/content/product-catalog.json";

export interface ProductGuideFormatItem {
  name: string;
  description: string;
  icon: "boxes" | "trays" | "pallets" | "displays";
}

export interface ProductGuidePillarItem {
  number: string;
  title: string;
  description: string;
}

export interface ProductGuideComparisonRow {
  construction: string;
  structure: string;
  typicalUse: string;
}

export interface ProductGuideRelatedCard {
  badge: string;
  category: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface ProductGuideContent {
  slug: string;
  introduce: {
    eyebrow: string;
    heading: string;
    description: string;
    badgeLabel: string;
    badgeValue: string;
    badgeCaption: string;
  };
  formats: ProductGuideFormatItem[];
  splitBanner: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    stripValue: string;
    stripLabel: string;
    stripVertical: string;
    image: string;
    imageAlt: string;
    imageFit?: "contain" | "cover";
  };
  pillars: {
    heading: string;
    paragraphs: string[];
    items: ProductGuidePillarItem[];
  };
  showcase: {
    cardHeading: string;
    cardDescription: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    facilityImage: string;
    facilityAlt: string;
    facilityTitle: string;
    lineImage?: string;
    lineAlt?: string;
    lineTitle?: string;
    comparisonTitle?: string;
    rows?: ProductGuideComparisonRow[];
  };
  relatedCards: ProductGuideRelatedCard[];
}

export const corrugatedBoxesGuide: ProductGuideContent = {
  slug: "corrugated-boxes",
  introduce: {
    eyebrow: "PremPackaging · Unit 3",
    heading: "Engineered Corrugated Packaging",
    description:
      "Prem Industries manufactures 3-, 5- and 7-ply corrugated boxes, trays, pallets and retail displays built for automated packing lines, warehousing and transit protection.",
    badgeLabel: "Prem Industries Corrugation",
    badgeValue: "1977",
    badgeCaption: "Manufacturing Since",
  },
  formats: [
    {
      name: "3, 5 & 7 Ply Boxes",
      description: "Single-, double- and triple-wall cartons matched to load weight and stacking.",
      icon: "boxes",
    },
    {
      name: "Fruit Trays & Bins",
      description: "Ventilated open produce formats engineered for cold-chain handling.",
      icon: "trays",
    },
    {
      name: "Corrugated Pallets",
      description: "Lightweight, recyclable paper-based load platforms for clean transit.",
      icon: "pallets",
    },
    {
      name: "E-Flute & PDQ Displays",
      description: "Fine-flute printed cartons, pizza boxes and shelf-ready retail trays.",
      icon: "displays",
    },
  ],
  splitBanner: {
    heading: "Board Strength Matched to Every Route",
    description:
      "From compact E-flute retail cartons to heavy-duty 7-ply industrial shippers, every board grade is configured around product weight, flute profile, print finish and pallet stacking.",
    ctaLabel: "Explore Unit 3 Capabilities",
    ctaHref: "#manufacturing",
    stripValue: "3/5/7",
    stripLabel: "Ply Grades",
    stripVertical: "UNIT 3 · GREATER NOIDA · AUTOMATED LINE",
    image: "/Products/PremPackagingProducts/CORRUGATED BOXES.png",
    imageAlt: "Open and closed corrugated shipping boxes",
    imageFit: "contain",
  },
  pillars: {
    heading: "Manufacturing & Customization",
    paragraphs: [
      "Unit 3 in Greater Noida combines automated high-speed board production with precision converting, 2-colour flexo and offset litho-laminated printing.",
      "Our packaging engineers support 3D rendering, digital corrugated prototyping and in-house lab testing before repeat production.",
    ],
    items: [
      {
        number: "01",
        title: "Automated Board Line",
        description:
          "Ming Wei computerized 5-ply line with 1.8 m working width and up to 225 m/min speed.",
      },
      {
        number: "02",
        title: "A, B, C & E Fluting",
        description:
          "Tungsten carbide fluting rolls paired with rotary slitter scorer, stacker and glue kitchen.",
      },
      {
        number: "03",
        title: "Print & Prototyping",
        description:
          "2-colour flexo, litho-lamination, 3D rendering and digital sample-making capabilities.",
      },
      {
        number: "04",
        title: "Quality & Solar Unit 3",
        description:
          "In-house material testing, recyclable fibre options and 0.5 MW rooftop solar power.",
      },
    ],
  },
  showcase: {
    cardHeading: "Unit 3 & Ply Specifications",
    cardDescription:
      "Verified Greater Noida corrugated infrastructure, converting line and 3-, 5- and 7-ply board comparison.",
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
    secondaryLabel: "Explore PremPackaging",
    secondaryHref: "https://prempackaging.com",
    facilityImage: "/unit/Unit3.png",
    facilityAlt: "Aerial view of Prem Industries Unit 3 in Greater Noida",
    facilityTitle: "Unit 3 Corrugated Manufacturing Facility — Greater Noida",
    lineImage: "/clients/PackagingSector.jpg",
    lineAlt: "Corrugated material moving through packaging machinery",
    lineTitle: "Automated Board Converting & Packaging Line",
    comparisonTitle: "3, 5 & 7 Ply Board Comparison",
    rows: [
      {
        construction: "3 Ply",
        structure: "2 liners · 1 flute",
        typicalUse: "Light-duty cartons & retail packs",
      },
      {
        construction: "5 Ply",
        structure: "3 liners · 2 flutes",
        typicalUse: "Transit cartons & stacked pallet loads",
      },
      {
        construction: "7 Ply",
        structure: "4 liners · 3 flutes",
        typicalUse: "Heavy industrial & export packaging",
      },
    ],
  },
  relatedCards: [
    {
      badge: "01",
      category: "PremPackaging",
      title: "Offset Printed Cartons / Folding Cartons",
      href: "/products/offset-printed-cartons-folding-cartons",
      image: "/Products/Navbar/Colorful Packaging Showcase in Print Factory.png",
      imageAlt: "Offset printed folding cartons in production",
    },
    {
      badge: "02",
      category: "PremPackaging",
      title: "Flexible Laminates & Pouches",
      href: "/products/flexible-laminates-pouches",
      image: "/Products/Navbar/Flexible Packaging Showcase in Modern Factory.png",
      imageAlt: "Flexible laminates and pouches packaging showcase",
    },
    {
      badge: "03",
      category: "PremPackaging",
      title: "Luxury Rigid Boxes",
      href: "/products/rigid-boxes",
      image: "/Products/Navbar/Luxury Gift Box Collection.png",
      imageAlt: "Luxury rigid gift box collection",
    },
  ],
};

export const productGuides: Record<string, ProductGuideContent> = {
  [corrugatedBoxesGuide.slug]: corrugatedBoxesGuide,
};

const ROUTE_IMAGE_MAP: Record<string, string> = {
  "/injection-molding/consumer-durable-components":
    "/Products/Navbar/Industrial Plastic Components Display.png",
  "/injection-molding/custom-injection-moulding":
    "/Products/Navbar/Precision Plastic Components on Factory Floor.png",
  "/injection-molding/material-handling-logistics":
    "/Products/Navbar/Industrial Plastic Logistics Display.png",
  "/sheet-metal-components/sheet-metal-fabrication":
    "/Products/Navbar/Industrial Metal Fabrication Showcase.png",
  "/steel-trading": "/home/hero-steel.jpg",
  "/steel-trading/coils-processed-steel":
    "/Products/Navbar/Industrial Steel Coils and Sheets Showcase.png",
  "/steel-trading/plates-sheets": "/Products/Navbar/Industrial Metal Sheets Display.png",
  "/steel-trading/structural-steel": "/Products/Navbar/Steel Profiles in a Polished Warehouse.png",
  "/steel-trading/bars-flats": "/Products/Navbar/Industrial Steel Bar Showcase.png",
  "/steel-trading/pipes-hollow-sections": "/Products/Navbar/Industrial Steel Pipe Bundles.png",
};

function getDivisionDefaults(divisionLabel?: string): {
  eyebrow: string;
  facilityImage: string;
  facilityTitle: string;
  stripValue: string;
  stripLabel: string;
  stripVertical: string;
} {
  const lower = (divisionLabel ?? "").toLowerCase();
  if (lower.includes("packag")) {
    return {
      eyebrow: "PremPackaging",
      facilityImage: "/unit/Unit3.png",
      facilityTitle: "Automated Packaging & Converting Infrastructure",
      stripValue: "UNIT 3",
      stripLabel: "PACKAGING",
      stripVertical: "PREM INDUSTRIES · PACKAGING DIVISION",
    };
  }
  if (lower.includes("injection") || lower.includes("mould")) {
    return {
      eyebrow: "Injection Moulding",
      facilityImage: "/Products/Navbar/Precision Plastic Components on Factory Floor.png",
      facilityTitle: "High-Tonnage Injection Moulding Operations (160T–3,000T)",
      stripValue: "3000T",
      stripLabel: "MAX CLAMP",
      stripVertical: "PREM INDUSTRIES · INJECTION MOULDING",
    };
  }
  if (lower.includes("steel") || lower.includes("metal")) {
    return {
      eyebrow: divisionLabel || "Sheet Metal & Steel",
      facilityImage: "/home/hero-steel.jpg",
      facilityTitle: "Precision Sheet Metal & Steel Processing",
      stripValue: "ISO",
      stripLabel: "GRADE STEEL",
      stripVertical: "PREM INDUSTRIES · SHEET METAL & STEEL",
    };
  }
  return {
    eyebrow: divisionLabel || "Prem Industries",
    facilityImage: "/home/Innovation.jpg",
    facilityTitle: "Industrial Manufacturing & Quality Operations",
    stripValue: "1977",
    stripLabel: "ESTABLISHED",
    stripVertical: "PREM INDUSTRIES INDIA LIMITED",
  };
}

function resolveRelatedImage(href: string, fallback: string): string {
  if (ROUTE_IMAGE_MAP[href]) return ROUTE_IMAGE_MAP[href];
  if (href.startsWith("/products/")) {
    const slug = href.replace("/products/", "");
    const match = catalog.products.find((p) => p.slug === slug);
    if (match?.image) return match.image;
  }
  return fallback;
}

export interface BuildProductGuideInput {
  title: string;
  divisionLabel?: string;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  features: string[];
  cta?: {
    title: string;
    text: string;
    href: string;
    linkLabel?: string;
  };
  related: Array<{ label: string; href: string }>;
}

function ensureMinimumRelated(
  related: Array<{ label: string; href: string }>,
  currentTitle: string,
  divisionLabel?: string,
): Array<{ label: string; href: string }> {
  const seen = new Set<string>();
  const normalizedTitle = currentTitle.trim().toLowerCase();
  const result: Array<{ label: string; href: string }> = [];

  for (const item of related) {
    if (!seen.has(item.href) && item.label.trim().toLowerCase() !== normalizedTitle) {
      seen.add(item.href);
      result.push(item);
    }
  }

  if (result.length >= 3) {
    return result.slice(0, 3);
  }

  const lower = (divisionLabel ?? "").toLowerCase();
  const fallbacks: Array<{ label: string; href: string }> =
    lower.includes("steel") || lower.includes("metal")
      ? [
          {
            label: "Sheet Metal Fabrication",
            href: "/sheet-metal-components/sheet-metal-fabrication",
          },
          {
            label: "Coils / Processed Steel",
            href: "/steel-trading/coils-processed-steel",
          },
          {
            label: "Plates & Sheets",
            href: "/steel-trading/plates-sheets",
          },
          {
            label: "Structural Steel",
            href: "/steel-trading/structural-steel",
          },
        ]
      : [];

  for (const item of fallbacks) {
    if (result.length >= 3) break;
    if (!seen.has(item.href) && item.label.trim().toLowerCase() !== normalizedTitle) {
      seen.add(item.href);
      result.push(item);
    }
  }

  for (const product of catalog.products) {
    if (result.length >= 3) break;
    const href = `/products/${product.slug}`;
    if (!seen.has(href) && product.name.trim().toLowerCase() !== normalizedTitle) {
      seen.add(href);
      result.push({ label: product.name, href });
    }
  }

  return result.slice(0, 3);
}

export function buildProductGuideFromProps(input: BuildProductGuideInput): ProductGuideContent {
  const defaults = getDivisionDefaults(input.divisionLabel);
  const icons: ProductGuideFormatItem["icon"][] = ["boxes", "trays", "pallets", "displays"];
  const primaryImage = input.image || defaults.facilityImage;
  const resolvedRelated = ensureMinimumRelated(
    input.related,
    input.title,
    input.divisionLabel,
  );

  const topFeatures = input.features.slice(0, 4);
  const pillarFeatures =
    input.features.length > 4 ? input.features.slice(4, 8) : input.features.slice(0, 4);

  return {
    slug: input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    introduce: {
      eyebrow: defaults.eyebrow,
      heading: input.title,
      description:
        input.paragraphs[0] ??
        `Industrial ${input.title.toLowerCase()} engineered for consistent manufacturing quality and repeat supply.`,
      badgeLabel: "Prem Industries India Limited",
      badgeValue: "1977",
      badgeCaption: "Established",
    },
    formats: (topFeatures.length > 0
      ? topFeatures
      : [`Custom ${input.title}`, "Precision Tooling", "Quality Inspection", "Repeat Supply"]
    ).map((feat, idx) => ({
      name: feat,
      description: `${defaults.eyebrow} capability tailored for industrial specifications and consistent batch delivery.`,
      icon: icons[idx % icons.length],
    })),
    splitBanner: {
      heading: `Built for Industrial ${input.title}`,
      description:
        input.paragraphs[1] ??
        input.paragraphs[0] ??
        `Manufactured under strict process control to support OEM and commercial supply programmes.`,
      ctaLabel: "Explore Specifications",
      ctaHref: "#manufacturing",
      stripValue: defaults.stripValue,
      stripLabel: defaults.stripLabel,
      stripVertical: defaults.stripVertical,
      image: primaryImage,
      imageAlt: input.imageAlt ?? input.title,
      imageFit: primaryImage.toLowerCase().includes("corrugated boxes.png") ? "contain" : "cover",
    },
    pillars: {
      heading: "Key Capabilities & Highlights",
      paragraphs:
        input.paragraphs.length > 1
          ? input.paragraphs.slice(0, 2)
          : [
              input.paragraphs[0] ??
                `Prem Industries supports ${input.title.toLowerCase()} with dedicated production capacity and quality verification.`,
              "Contact our engineering and sales teams to align material grades, tolerances and dispatch schedules.",
            ],
      items: (pillarFeatures.length > 0
        ? pillarFeatures
        : ["Material Verification", "Process Control", "Custom Specifications", "Pan-India Dispatch"]
      ).map((feat, idx) => ({
        number: String(idx + 1).padStart(2, "0"),
        title: feat,
        description: `Supported within Prem Industries' ${defaults.eyebrow.toLowerCase()} operations with documented quality checkpoints.`,
      })),
    },
    showcase: {
      cardHeading: input.cta?.title ?? input.title,
      cardDescription:
        input.cta?.text ??
        `Discuss ${input.title.toLowerCase()} specifications, volumes and delivery schedules with our team.`,
      ctaLabel: input.cta?.linkLabel ?? "Contact Our Team",
      ctaHref: input.cta?.href ?? "/contact",
      secondaryLabel: "View All Products",
      secondaryHref: "/products",
      facilityImage: primaryImage,
      facilityAlt: input.imageAlt ?? input.title,
      facilityTitle: `${input.title} — ${defaults.eyebrow}`,
      lineImage: defaults.facilityImage,
      lineAlt: defaults.facilityTitle,
      lineTitle: defaults.facilityTitle,
    },
    relatedCards: resolvedRelated.map((item, idx) => ({
      badge: String(idx + 1).padStart(2, "0"),
      category: defaults.eyebrow,
      title: item.label,
      href: item.href,
      image: resolveRelatedImage(item.href, defaults.facilityImage),
      imageAlt: item.label,
    })),
  };
}
