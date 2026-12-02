import type { Metadata } from "next";

import { pdfCopy } from "@/lib/pdf-copy";
import { siteConfig } from "@/lib/site";
import { siteUiCopy } from "@/lib/site-ui-copy";

export type InfoGridItem = { label: string };
export type InfoListItem = { label: string; detail?: string };
export type InfoTimelineItem = { label: string; detail: string };
export type InfoStatItem = { label: string; value: string };

type InfoSectionBase = {
  id: string;
  title: string;
};

export type InfoSection =
  | (InfoSectionBase & {
      kind?: "prose";
      paragraphs: string[];
      items?: string[];
      image?: string;
      imageAlt?: string;
    })
  | (InfoSectionBase & { kind: "grid"; items: InfoGridItem[]; image?: string; imageAlt?: string })
  | (InfoSectionBase & { kind: "list"; items: InfoListItem[]; image?: string; imageAlt?: string })
  | (InfoSectionBase & { kind: "timeline"; items: InfoTimelineItem[] })
  | (InfoSectionBase & { kind: "stats"; items: InfoStatItem[] });

export type InfoPage = {
  route: string;
  navLabel: string;
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
  keywords?: string[];
  sections: InfoSection[];
};

const rdSentences = pdfCopy.researchAndDevelopment.split(". ");
const rdLede = `${rdSentences[0]}.`;
const rdDetail = `${rdSentences.slice(1).join(". ")}.`;

const matchCopy = (value: string, pattern: RegExp): string =>
  value.match(pattern)?.[0] ?? "";

const greenSentences = pdfCopy.greenInitiative.split(". ");
const roadmapItems: InfoTimelineItem[] = pdfCopy.roadmap.map((item) => {
  const [detail, year] = item.split(": ");
  return { label: year ?? "", detail: item || detail };
});
const expansionItems: InfoTimelineItem[] = pdfCopy.futureExpansion.map((item) => {
  const [detail, year] = item.split(": ");
  return { label: year ?? "", detail: item || detail };
});

export const infoPages = {
  "/services/flexible-film-engineering": {
    route: "/services/flexible-film-engineering",
    navLabel: "Flexible Film Engineering",
    title: "Flexible film engineering",
    lede: pdfCopy.flexiblePackagingApproach,
    heroImage: "/img/products/flexible-laminates-pouches.jpg",
    heroImageAlt: "Flexible laminates and pouches at Prem Industries India Limited",
    sections: [
      {
        id: "flexible-materials",
        title: "Built around the product and its process",
        paragraphs: pdfCopy.flexiblePackagingMaterials,
        image: "/img/products/bubble-pouch.jpg",
        imageAlt: "Flexible pouch packaging at Prem Industries India Limited",
      },
      {
        id: "film-formats",
        title: "Tailor-made formats and properties",
        kind: "list",
        items: pdfCopy.flexibleFilmProperties.map((property) => ({ label: property })),
      },
      {
        id: "flexible-processes",
        title: "Converting under one roof",
        kind: "grid",
        items: pdfCopy.flexibleInHouseProcesses.map((process) => ({ label: process })),
      },
    ],
  },
  "/services/carton-design-and-prepress": {
    route: "/services/carton-design-and-prepress",
    navLabel: "Carton Design & Prepress",
    title: "Carton design and prepress",
    lede: pdfCopy.cartonDesignApproach,
    heroImage: "/img/products/offset-printed-cartons-folding-cartons.jpg",
    heroImageAlt: "Offset printed cartons at Prem Industries India Limited",
    sections: [
      {
        id: "carton-design",
        title: "Functional designs that build brand equity",
        paragraphs: [pdfCopy.cartonDesignExpertise],
        items: pdfCopy.cartonDesignCapabilities,
        image: "/img/products/variable-depth-box.jpg",
        imageAlt: "Printed carton formats at Prem Industries India Limited",
      },
      {
        id: "carton-prepress",
        title: "From graphic files to press-ready output",
        paragraphs: [pdfCopy.cartonPrepress],
      },
      {
        id: "carton-testing",
        title: "Product development and technical support",
        paragraphs: [pdfCopy.cartonTestingCenters],
      },
    ],
  },
  "/services/print-finishing-and-litho-lamination": {
    route: "/services/print-finishing-and-litho-lamination",
    navLabel: "Print Finishing & Litho Lamination",
    title: "Print finishing and litho lamination",
    lede: pdfCopy.printEnhancementsIntro,
    heroImage: "/img/products/rigid-boxes.jpg",
    heroImageAlt: "Printed cartons and rigid boxes at Prem Industries India Limited",
    sections: [
      {
        id: "print-enhancements",
        title: "Options documented in the folding carton profile",
        kind: "list",
        items: pdfCopy.printEnhancementOptions.map((option) => ({ label: option })),
      },
      {
        id: "litho-lamination",
        title: "High-quality graphics on corrugated boxes",
        paragraphs: pdfCopy.lithoLamination,
        image: "/img/products/corrugated-boxes.jpg",
        imageAlt: "Corrugated boxes at Prem Industries India Limited",
      },
    ],
  },
  "/services/corrugated-structural-design-and-sampling": {
    route: "/services/corrugated-structural-design-and-sampling",
    navLabel: "Corrugated Design & Sampling",
    title: "Corrugated structural design and sampling",
    lede: pdfCopy.eFluteBoxes.at(-1) ?? "",
    heroImage: "/img/products/corrugated-boxes.jpg",
    heroImageAlt: "Corrugated boxes at Prem Industries India Limited",
    sections: [
      {
        id: "e-flute-boxes",
        title: "High tear resistance and precise finish",
        paragraphs: pdfCopy.eFluteBoxes.slice(0, -1),
        image: "/img/products/m-folder.jpg",
        imageAlt: "Corrugated carton formats at Prem Industries India Limited",
      },
      {
        id: "corrugated-solutions",
        title: "Automatic production and E-flute lamination",
        kind: "list",
        items: pdfCopy.corrugatedSolutions.map((solution) => ({ label: solution })),
      },
      {
        id: "rigid-box-construction",
        title: "Set-up boxes that do not collapse",
        paragraphs: pdfCopy.rigidBoxConstruction,
      },
      {
        id: "sample-making",
        title: "Kongsberg XE and ArtiosCAD",
        paragraphs: pdfCopy.digitalSampleMaking,
      },
    ],
  },
  "/quality": {
    route: "/quality",
    navLabel: "Quality & Compliance",
    title: "Industrial Manufacturing Quality Assurance | Prem Industries",
    lede: "Prem Industries operates industrial manufacturing quality assurance across packaging, sheet metal, injection moulding and steel processing. Our quality control systems cover process control, material inspection, in-process testing and final dispatch approval, delivering precision manufacturing standards for OEM and B2B customers.",
    heroImage: "/quality/hero-inspection.jpg",
    heroImageAlt:
      "Quality control worker measuring a metal component with a gauge in an industrial workshop",
    sections: [
      {
        id: "quality-policy",
        title: "Documented quality priorities",
        kind: "list",
        items: pdfCopy.qualityPolicies.map((policy) => ({ label: policy })),
      },
    ],
  },
  "/research-development": {
    route: "/research-development",
    navLabel: "Research & Development",
    title: "Industrial Research and Development | Prem Industries",
    lede: "Prem Industries conducts industrial research and development across manufacturing innovation, product engineering and tooling development. Our R&D capability supports packaging, sheet metal, injection moulding and steel processing programmes with design for manufacturability, material selection and process optimisation.",
    heroImage: "/home/Innovation.jpg",
    heroImageAlt: siteUiCopy.home.packagingLineAlt,
    sections: [
      {
        id: "rd-team",
        title: "Ideas developed across disciplines",
        paragraphs: [rdDetail],
        image: "/about/about.jpg",
        imageAlt: siteUiCopy.home.aboutImageAlt,
      },
      {
        id: "rd-focus",
        title: "What guides our development work",
        kind: "grid",
        items: pdfCopy.usps.map((usp) => ({ label: usp })),
      },
    ],
  },
  "/sustainability": {
    route: "/sustainability",
    navLabel: "Sustainability",
    title: "Sustainable Manufacturing India | Prem Industries",
    lede: "Prem Industries is committed to sustainable manufacturing in India, with responsible manufacturing practices, resource efficiency and industrial waste reduction across our packaging, sheet metal, injection moulding and steel processing operations. Our green initiative roadmap outlines long-term sustainability milestones for lower environmental impact.",
    heroImage: "/home/Sustainability.jpg",
    heroImageAlt: "Sustainability at Prem Industries India Limited",
    sections: [
      {
        id: "green-initiative",
        title: "A measured path to lower impact",
        kind: "timeline",
        items: [
          { label: "2030 goal", detail: `${greenSentences[0]}.` },
          { label: "Already installed", detail: `${greenSentences[1]}.` },
        ],
      },
      {
        id: "roadmap",
        title: "Long-term sustainability milestones",
        kind: "timeline",
        items: roadmapItems,
      },
    ],
  },
  "/about/growth-and-investment": {
    route: "/about/growth-and-investment",
    navLabel: "Growth & Investment",
    title: "Prem Industries Growth & Investment | Manufacturing Expansion",
    lede: "Prem Industries growth and investment programmes document our manufacturing expansion across sheet metal, injection moulding and packaging. With initial and projected investment in specialised manufacturing units, power backup and monthly steel supply capacity, we are scaling production infrastructure to serve OEM and industrial customers across India.",
    heroImage: "/sheetmetal/infrastructure/bg.jpg",
    heroImageAlt: siteUiCopy.home.deliveryImageAlt,
    sections: [
      {
        id: "investment",
        title: "Documented investment",
        kind: "stats",
        items: [
          {
            label: "Initial investment",
            value: pdfCopy.sheetMetalInvestment[0] ?? "",
          },
          {
            label: "Projected investment",
            value: pdfCopy.sheetMetalInvestment[1] ?? "",
          },
          {
            label: "Power backup",
            value: pdfCopy.sheetMetalFacility.powerBackup,
          },
          {
            label: "Monthly steel supply",
            value: matchCopy(pdfCopy.trading, /\d+ metric tonnes per month/),
          },
        ],
      },
      {
        id: "expansion",
        title: "Expansion priorities",
        kind: "timeline",
        items: expansionItems,
      },
      {
        id: "roadmap-investment",
        title: "Long-term milestones",
        kind: "timeline",
        items: roadmapItems,
      },
    ],
  },
  "/future-roadmap": {
    route: "/future-roadmap",
    navLabel: "Future Expansion",
    title: "Prem Industries Future Expansion & Growth Plans",
    lede: "Prem Industries future expansion plans cover growth investment, capacity expansion and new manufacturing capabilities across packaging, sheet metal, injection moulding and steel processing. Our roadmap outlines long-term milestones for scaling production, entering new markets and strengthening our position as an industrial manufacturing company in India.",
    heroImage: "/about/vision.jpg",
    heroImageAlt: pdfCopy.name,
    sections: [
      {
        id: "future-expansion",
        title: "Documented expansion priorities",
        kind: "timeline",
        items: expansionItems,
      },
      {
        id: "future-focus",
        title: "Where the plan is heading",
        kind: "list",
        items: pdfCopy.futurePlans.map((plan) => ({ label: plan })),
      },
    ],
  },
  "/infrastructure": {
    route: "/infrastructure",
    navLabel: "Infrastructure",
    title: "Industrial Manufacturing Infrastructure India | Prem Industries",
    lede: "Prem Industries operates industrial manufacturing infrastructure across specialised manufacturing units in Uttar Pradesh, with production infrastructure covering packaging, sheet metal, injection moulding and steel processing. Our manufacturing facilities support precision component production, warehousing and industrial supply chain operations.",
    heroImage: "/img/products/home-hero-packaging.jpg",
    heroImageAlt:
      "Manufacturing floor and automated production lines at Prem Industries India Limited",
    sections: [
      {
        id: "company-footprint",
        title: "Manufacturing and warehousing at a glance",
        kind: "stats",
        items: [
          {
            label: "Employees",
            value: matchCopy(pdfCopy.infrastructure, /\d+\+/),
          },
          { label: "Specialised manufacturing units", value: "3" },
          {
            label: "Manufacturing area",
            value: matchCopy(pdfCopy.infrastructure, /4,75,000 square feet/),
          },
          {
            label: "Warehousing locations",
            value: matchCopy(pdfCopy.infrastructure, /\d+ warehousing locations/).split(" ")[0],
          },
          {
            label: "Warehousing area",
            value: matchCopy(pdfCopy.infrastructure, /1,00,000 square feet/),
          },
        ],
      },
      {
        id: "sheet-metal-facility",
        title: "A dedicated fabrication plant",
        paragraphs: [pdfCopy.sheetMetalInfrastructure],
        image: "/sheetmetal/infrastructure/1.jpg",
        imageAlt: "Sheet metal fabrication facility at Prem Industries India Limited",
      },
      {
        id: "facility-facts",
        title: "Documented plant details",
        kind: "stats",
        items: [
          { label: "Area", value: pdfCopy.sheetMetalFacility.area },
          { label: "Built-up area", value: pdfCopy.sheetMetalFacility.builtUpArea },
          { label: "Power backup", value: pdfCopy.sheetMetalFacility.powerBackup },
          { label: "Initial investment", value: pdfCopy.sheetMetalFacility.initialInvestment },
          { label: "Projected investment", value: pdfCopy.sheetMetalFacility.projectedInvestment },
        ],
      },
    ],
  },
  "/machinery": {
    route: "/machinery",
    navLabel: "Machinery & Equipment",
    title: "Prem Industries Manufacturing Machinery & Equipment",
    lede: "Prem Industries operates production equipment and plant machinery across packaging, sheet metal and injection moulding divisions. Our machinery supports precision sheet metal fabrication, press shop operations, coil slitting and injection moulding programmes with documented equipment lists and technical specifications for OEM and industrial customers.",
    heroImage: "/injectionmolding/machinecut.jpg",
    heroImageAlt: siteUiCopy.home.machineryAlt,
    sections: [
      {
        id: "equipment",
        title: "Documented production equipment",
        kind: "list",
        items: pdfCopy.equipment.map((item) => ({
          label: item.name,
          detail: item.details.join(" · "),
        })),
      },
      {
        id: "plant-machinery",
        title: "Sheet metal plant machinery",
        kind: "list",
        items: pdfCopy.sheetMetalPlantMachinery.map((item) => ({ label: item })),
      },
    ],
  },
  "/locations": {
    route: "/locations",
    navLabel: "Our Units",
    title: "Prem Industries Manufacturing Facilities Uttar Pradesh",
    lede:
      "Prem Industries manufacturing facilities span specialised manufacturing units across Ghaziabad, Greater Noida and Dadri in Uttar Pradesh. Our industrial facilities support packaging, sheet metal, injection moulding and steel processing operations with production infrastructure and logistics capabilities for B2B and OEM customers.",
    heroImage: "/unit/Unit-2.jpg.jpeg",
    heroImageAlt: "Prem Industries manufacturing facility in Uttar Pradesh",
    keywords: [
      "manufacturing facilities Uttar Pradesh",
      "Prem Industries locations",
      "Ghaziabad manufacturing",
      "Greater Noida industrial",
      "Dadri manufacturing",
      "flexible packaging",
      "offset printing",
      "corrugated boxes",
      "sheet metal manufacturing",
    ],
    sections: [
      {
        id: "hero-intro",
        title: "Manufacturing Overview",
        kind: "prose",
        paragraphs: [
          "Built for Precision. Equipped for Scale.",
          "Prem Industries operates four specialised manufacturing units across three industrial locations in Uttar Pradesh, with a legacy of engineering excellence since 1966. Our facilities combine advanced technology with disciplined production processes to deliver consistent packaging and metal components for demanding B2B and OEM requirements.",
        ],
      },
      {
        id: "units",
        title: "Our Manufacturing Units",
        kind: "list",
        items: pdfCopy.units.map((unit) => ({
          label: unit.name,
          detail: unit.address,
        })),
      },
    ],
  },
  "/steel-trading": {
    route: "/steel-trading",
    navLabel: "Steel Trading",
    title: "Steel trading",
    lede: pdfCopy.trading,
    keywords: [
      "steel trading India",
      "MS angle supplier",
      "MS channel supplier",
      "MS beam supplier",
      "steel supplier Delhi NCR",
      "OEM steel supply",
      "structural steel trading",
      "GP sheet supplier",
      "CR sheet supplier",
      "HR coil supplier",
    ],
    heroImage: "/home/sector-steelsector.jpg",
    heroImageAlt: "Steel sector at Prem Industries India Limited",
    sections: [
      {
        id: "trading-scale",
        title: "Supply documented in the company profile",
        kind: "stats",
        items: [
          { label: "Current supply", value: matchCopy(pdfCopy.trading, /\d+ metric tonnes per month/) },
          { label: "Customer base", value: matchCopy(pdfCopy.trading, /major OEMs in North India/) },
        ],
      },
      {
        id: "trading-products",
        title: "Steel and metal products",
        kind: "grid",
        items: pdfCopy.currentTradingProducts.map((product) => ({ label: product })),
      },
      {
        id: "coil-processing-materials",
        title: "Coil processing materials",
        kind: "grid",
        image: "/sheetmetal/slitting-1.jpg",
        imageAlt: "Steel coil processing materials at Prem Industries India Limited",
        items: pdfCopy.coilProcessingMaterials.map((material) => ({ label: material })),
      },
    ],
  },
  "/steel-trading/structural-steel": {
    route: "/steel-trading/structural-steel",
    navLabel: "Structural Steel",
    title: "Structural Steel",
    lede: "MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.",
    keywords: [
      "structural steel India",
      "MS angle supplier",
      "MS channel supplier",
      "MS beam supplier",
      "structural steel fabrication",
      "construction steel supplier",
      "infrastructure steel Delhi NCR",
    ],
    heroImage: "/Products/Navbar/Steel Profiles in a Polished Warehouse.png",
    heroImageAlt: "Structural steel products at Prem Industries India Limited",
    sections: [
      {
        id: "structural-steel-overview",
        title: "Structural Steel",
        paragraphs: [
          "MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.",
          "Structural steel products are supplied in various grades, dimensions and tolerances to meet customer specifications for building, infrastructure and heavy engineering applications.",
        ],
      },
      {
        id: "structural-steel-applications",
        title: "Typical Applications",
        kind: "list",
        items: [
          { label: "Construction and infrastructure" },
          { label: "Fabrication and structural frameworks" },
          { label: "Heavy engineering projects" },
          { label: "Industrial shed and warehouse construction" },
        ],
      },
    ],
  },
  "/steel-trading/bars-flats": {
    route: "/steel-trading/bars-flats",
    navLabel: "Bars & Flats",
    title: "Bars & Flats",
    lede: "MS round bar, square bar, flat and chequered plate for general engineering and manufacturing applications.",
    keywords: [
      "MS round bar supplier",
      "MS square bar supplier",
      "MS flat supplier",
      "MS chequered plate supplier",
      "steel bars flats India",
      "engineering steel supplier",
      "MS bar trader Delhi NCR",
    ],
    heroImage: "/Products/Navbar/Industrial Steel Bar Showcase.png",
    heroImageAlt: "Bars and flats steel products at Prem Industries India Limited",
    sections: [
      {
        id: "bars-flats-overview",
        title: "Bars & Flats",
        paragraphs: [
          "MS round bar, square bar, flat and chequered plate for general engineering and manufacturing applications.",
          "Available in multiple sizes and grades to support fabrication, machining and general industrial supply requirements.",
        ],
      },
      {
        id: "bars-flats-list",
        title: "Product Range",
        kind: "list",
        items: [
          { label: "MS Round Bar" },
          { label: "MS Square Bar" },
          { label: "MS Flat" },
          { label: "MS Chequered Plate" },
        ],
      },
    ],
  },
  "/steel-trading/plates-sheets": {
    route: "/steel-trading/plates-sheets",
    navLabel: "Plates & Sheets",
    title: "Plates & Sheets",
    lede: "GC sheet, GP sheet, CR sheet, HR coil and HR sheet for appliance, automotive and industrial supply chains.",
    keywords: [
      "GC sheet supplier",
      "GP sheet supplier",
      "CR sheet supplier",
      "HR coil supplier",
      "HR sheet supplier",
      "GPSP sheet supplier",
      "steel sheets plates India",
      "appliance steel sheet supplier",
    ],
    heroImage: "/Products/Navbar/Industrial Metal Sheets Display.png",
    heroImageAlt: "Plates and sheets steel products at Prem Industries India Limited",
    sections: [
      {
        id: "plates-sheets-overview",
        title: "Plates & Sheets",
        paragraphs: [
          "GC sheet, GP sheet, CR sheet, HR coil and HR sheet for appliance, automotive and industrial supply chains.",
          "Processed flat steel products available in various thicknesses, widths and surface finishes as per customer requirements.",
        ],
      },
      {
        id: "plates-sheets-list",
        title: "Product Range",
        kind: "list",
        items: [
          { label: "GC Sheet" },
          { label: "GP Sheet" },
          { label: "CR Sheet" },
          { label: "HR Coil" },
          { label: "HR Sheet" },
          { label: "GPSP Sheet" },
        ],
      },
    ],
  },
  "/steel-trading/pipes-hollow-sections": {
    route: "/steel-trading/pipes-hollow-sections",
    navLabel: "Pipes & Hollow Sections",
    title: "Pipes & Hollow Sections",
    lede: "MS square pipe, rectangular pipe and round tube for structural and mechanical applications.",
    keywords: [
      "MS square pipe supplier",
      "MS rectangular pipe supplier",
      "MS round pipe supplier",
      "steel hollow sections India",
      "structural pipe supplier",
      "mechanical steel tube supplier",
      "hollow section trader Delhi NCR",
    ],
    heroImage: "/Products/Navbar/Industrial Steel Pipe Bundles.png",
    heroImageAlt: "Pipes and hollow sections steel products at Prem Industries India Limited",
    sections: [
      {
        id: "pipes-hollow-sections-overview",
        title: "Pipes & Hollow Sections",
        paragraphs: [
          "MS square pipe, rectangular pipe and round tube for structural and mechanical applications.",
          "Hollow section steel products supplied in various dimensions and wall thicknesses for structural, mechanical and fabrication programmes.",
        ],
      },
      {
        id: "pipes-hollow-sections-list",
        title: "Product Range",
        kind: "list",
        items: [
          { label: "MS Square Pipe" },
          { label: "MS Rectangular Pipe" },
          { label: "MS Round Pipe" },
        ],
      },
    ],
  },
  "/steel-trading/coils-processed-steel": {
    route: "/steel-trading/coils-processed-steel",
    navLabel: "Coils / Processed Steel",
    title: "Coils / Processed Steel",
    lede: "Processed steel coils and sheets available in various grades, dimensions and tolerances as per customer requirements.",
    keywords: [
      "GP coil supplier",
      "HR coil supplier",
      "processed steel coils",
      "cut to length sheets",
      "steel coil processing India",
      "slit coils supplier",
      "GP HR coil trader",
    ],
    heroImage: "/Products/Navbar/Industrial Steel Coils and Sheets Showcase.png",
    heroImageAlt: "Coil slitting line at Prem Industries India Limited",
    sections: [
      {
        id: "coils-processed-steel-overview",
        title: "Coils / Processed Steel",
        paragraphs: [
          "Processed steel coils and sheets available in various grades, dimensions and tolerances as per customer requirements.",
          "Slit coils, cut-to-length sheets and processed flat products supplied for stamping, forming and fabrication supply chains.",
        ],
      },
      {
        id: "coils-processed-steel-list",
        title: "Product Range",
        kind: "list",
        items: [
          { label: "GP Coil" },
          { label: "HR Coil" },
          { label: "Processed Steel Coils" },
          { label: "Cut-to-Length Sheets" },
        ],
      },
      {
        id: "coil-processing-capabilities",
        title: "Coil Processing Capabilities",
        kind: "list",
        image: "/sheetmetal/ctl-1.jpg",
        imageAlt: "CTL cut to length machine at Prem Industries India Limited",
        items: pdfCopy.coilProcessingCapabilities.map((capability) => ({ label: capability })),
      },
    ],
  },
  "/steel-trading/steel-trading-businesses": {
    route: "/steel-trading/steel-trading-businesses",
    navLabel: "Steel Trading Businesses",
    title: "Steel Trading Businesses",
    lede: "PH Steel is the dedicated group entity for steel trading and supply.",
    keywords: [
      "PH Steel trading",
      "steel trading business India",
      "steel supply company",
      "OEM steel supplier",
      "steel trading Delhi NCR",
      "PH Steel group entity",
    ],
    heroImage: "/home/sector-steelsector.jpg",
    heroImageAlt: "Steel trading business at Prem Industries India Limited",
    sections: [
      {
        id: "steel-trading-businesses-overview",
        title: "Steel Trading Businesses",
        paragraphs: [
          "PH Steel is the dedicated group entity for steel trading and supply. Visit PH Steel for product specifications, grades, dimensions, standards and enquiry information.",
          "The corporate site distinguishes steel manufacturing from steel trading and links PH Steel as a separate steel-trading business/site.",
        ],
      },
    ],
  },
  "/injection-molding/custom-injection-moulding": {
    route: "/injection-molding/custom-injection-moulding",
    navLabel: "Custom Injection Moulding",
    title: "Custom Injection Moulding",
    lede: "Custom injection moulding programmes for appliance, consumer durable and industrial applications with mould design, tool engineering and secondary operations support.",
    heroImage: "/injectionmolding/machine.png",
    heroImageAlt: "Custom injection moulding at Prem Industries India Limited",
    sections: [
      {
        id: "custom-injection-moulding-overview",
        title: "Custom Injection Moulding",
        paragraphs: [
          "Prem Industries supports custom injection moulding programmes from concept to production. Our engineering team works with customers to develop moulds that meet dimensional, functional and manufacturability requirements.",
          "The capability covers mould flow analysis, tool design, material selection and design for manufacturability (DFM) support, helping customers optimise part geometry for reliable, repeatable production.",
        ],
      },
      {
        id: "custom-injection-moulding-process",
        title: "From Design to Production",
        kind: "list",
        items: [
          { label: "Concept and part design review" },
          { label: "Mould flow analysis and simulation" },
          { label: "Tool design and engineering" },
          { label: "Prototype development and sampling" },
          { label: "Production mould manufacturing" },
          { label: "Mould trial and validation" },
        ],
      },
    ],
  },
  "/injection-molding/consumer-durable-components": {
    route: "/injection-molding/consumer-durable-components",
    navLabel: "Consumer Durable Components",
    title: "Consumer Durable Components",
    lede: "Plastic components for home appliances, consumer electronics and durable goods through injection moulding and OEM/ODM programs.",
    heroImage: "/injectionmolding/machine.png",
    heroImageAlt: "Consumer durable components at Prem Industries India Limited",
    sections: [
      {
        id: "consumer-durable-components-overview",
        title: "Consumer Durable Components",
        paragraphs: [
          "Injection moulded components for consumer durables including home appliances, electronics and durable goods. Products include appliance housings, pallets, bins, totes and custom components.",
          "The machine range spans 160 to 3,000 tons, supporting everything from small precision parts to large appliance housings.",
        ],
      },
      {
        id: "consumer-durable-applications",
        title: "Typical Applications",
        kind: "list",
        items: [
          { label: "Appliance housings and enclosures" },
          { label: "Consumer electronic components" },
          { label: "Pallets, bins and totes" },
          { label: "Custom industrial components" },
        ],
      },
    ],
  },
  "/injection-molding/material-handling-logistics": {
    route: "/injection-molding/material-handling-logistics",
    navLabel: "Material Handling & Logistics Components",
    title: "Industrial Totes, Pallets & Material Handling | Prem Industries",
    lede: "Prem Industries provides industrial material handling solutions including injection moulded totes, pallets, crates and reusable containers. Our material handling products support manufacturing, warehousing and logistics applications with durable, stackable plastic storage bins and transit packaging designed for efficient material handling across industrial supply chains.",
    heroImage: "/injectionmolding/machine.png",
    heroImageAlt: "Material handling components at Prem Industries India Limited",
    sections: [
      {
        id: "material-handling-overview",
        title: "Material Handling & Logistics Components",
        paragraphs: [
          "Prem Industries produces injection moulded material handling and logistics components including pallets, bins, totes and custom containers for supply chain and warehousing applications.",
          "Components are designed for durability, stackability and efficient material handling across industrial and logistics sectors, supporting reusable industrial containers, plastic storage bins and heavy-duty plastic bins for manufacturing and distribution.",
        ],
      },
      {
        id: "material-handling-products",
        title: "Product Range",
        kind: "list",
        items: [
          { label: "Industrial plastic pallets" },
          { label: "Plastic totes manufacturer India" },
          { label: "Reusable industrial containers" },
          { label: "Plastic storage bins" },
          { label: "Industrial plastic crates" },
          { label: "Warehouse plastic pallets" },
          { label: "Material handling containers" },
          { label: "Reusable transit packaging" },
          { label: "Industrial logistics containers" },
          { label: "Heavy-duty plastic bins" },
        ],
      },
    ],
  },
  "/sheet-metal-components/sheet-metal-fabrication": {
    route: "/sheet-metal-components/sheet-metal-fabrication",
    navLabel: "Sheet Metal Fabrication",
    title: "Sheet Metal Fabrication",
    lede: "Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.",
    keywords: [
      "sheet metal fabrication India",
      "precision sheet metal components",
      "press shop services",
      "coil slitting services",
      "CTL cut to length",
      "shearing services",
      "sheet metal fabrication Dadri",
      "industrial sheet metal components",
    ],
    heroImage: "/Products/Navbar/Precision Sheet Metal Showcase.png",
    heroImageAlt: "Sheet metal fabrication press shop at Prem Industries India Limited",
    sections: [
      {
        id: "sheet-metal-fabrication-overview",
        title: "Sheet Metal Fabrication",
        paragraphs: [
          "Prem Industries offers integrated sheet metal fabrication from steel coil to finished component. Press shop operations include blanking, punching, bending, forming and deep drawing with machines from 40 to 650 tons.",
          "Fabrication capabilities support automotive, appliance, industrial and engineered product applications where repeatability, fit and finish are important.",
          "Our end-to-end workflow combines coil handling, precision cutting, forming and finishing under one roof, reducing vendor coordination and improving delivery timelines for production-critical components.",
        ],
      },
      {
        id: "sheet-metal-fabrication-processes",
        title: "Fabrication Processes",
        kind: "list",
        items: [
          { label: "Blanking" },
          { label: "Punching" },
          { label: "Bending" },
          { label: "Forming" },
          { label: "Deep drawing" },
        ],
      },
      {
        id: "sheet-metal-fabrication-capabilities",
        title: "Fabrication Capabilities",
        paragraphs: [
          "From prototype single-offs to production-scale runs, our fabrication facility supports diverse component geometries and material thicknesses. Key capabilities include precision blanking for close-tolerance parts, progressive die stamping for high-volume production, multi-stage forming for complex shapes, and deep drawing for hollow components. We work with carbon steel, stainless steel, aluminium, and coated sheet products, delivering components that meet exacting dimensional and surface finish requirements.",
        ],
        kind: "prose",
      },
      {
        id: "sheet-metal-component-types",
        title: "Sheet Metal Component Types",
        kind: "list",
        image: "/sheetmetal/fabrication-process.jpg",
        imageAlt: "Sheet metal fabrication process at Prem Industries India Limited",
        items: pdfCopy.sheetMetalComponentTypes.map((type) => ({ label: type })),
      },
    ],
  },
  "/services/mould-design-and-development": {
    route: "/services/mould-design-and-development",
    navLabel: "Mould Design & Engineering",
    title: "Mould Design & Engineering",
    lede: "In-house mould design and engineering capability supporting injection moulding programmes from concept to production tooling.",
    heroImage: "/injectionmolding/machine.png",
    heroImageAlt: "Mould design and engineering at Prem Industries India Limited",
    sections: [
      {
        id: "mould-design",
        title: "Mould Design and Engineering",
        paragraphs: [
          "Prem Industries supports injection moulding programmes with dedicated mould design and engineering capability. From initial concept through to production tooling, our engineering team works with customers to develop moulds that meet dimensional, functional and manufacturability requirements.",
          "The capability covers mould flow analysis, tool design, material selection and design for manufacturability (DFM) support, helping customers optimise part geometry for reliable, repeatable production.",
          "Our engineers leverage advanced simulation tools and industry best practices to validate designs before tooling, reducing iterations and accelerating time-to-market. We collaborate closely with customers from prototype evaluation through full-scale production, ensuring moulds perform consistently across run lengths and part variants.",
        ],
      },
      {
        id: "mould-process",
        title: "From Design to Production",
        kind: "list",
        items: [
          { label: "Concept and part design review" },
          { label: "Mould flow analysis and simulation" },
          { label: "Tool design and engineering" },
          { label: "Prototype development and sampling" },
          { label: "Production mould manufacturing" },
          { label: "Mould trial and validation" },
        ],
      },
      {
        id: "mould-capabilities",
        title: "Design Capabilities",
        kind: "list",
        items: [
          { label: "3D CAD modelling and surfacing" },
          { label: "Mould flow and thermal analysis" },
          { label: "Generative design optimisation" },
          { label: "Component and undercut design" },
          { label: "Hot runner and cold runner system design" },
          { label: "Magnetic and latch lock mechanisms" },
          { label: "Family mould and multi-cavity design" },
        ],
      },
    ],
  },
  "/services/secondary-operations": {
    route: "/services/secondary-operations",
    navLabel: "Secondary Operations",
    title: "Secondary Operations",
    lede: "Post-moulding and post-fabrication operations including assembly, finishing and value-added processing for injection moulded and sheet metal components.",
    heroImage: "/sheetmetal/weld.jpg",
    heroImageAlt: "Secondary operations at Prem Industries India Limited",
    sections: [
      {
        id: "secondary-ops-overview",
        title: "Secondary Operations",
        paragraphs: [
          "Prem Industries provides secondary operations that support both injection moulding and sheet metal fabrication programmes. These value-added processes bring components closer to finished goods, reducing the need for downstream vendor management and enabling faster time-to-market for finished products.",
          "Our integrated workshop combines welding, finishing, assembly and quality under one roof, eliminating the coordination overhead of engaging multiple specialist vendors. From small batches to production volumes, we deliver consistent results that meet your specifications and quality standards.",
        ],
      },
      {
        id: "secondary-ops-list",
        title: "Supported Operations",
        kind: "list",
        items: [
          { label: "Assembly and sub-assembly" },
          { label: "Welding (MIG, TIG, ARC, SPOT)" },
          { label: "Surface finishing and protection" },
          { label: "Quality inspection and testing" },
          { label: "Packaging and dispatch preparation" },
        ],
      },
      {
        id: "secondary-ops-weld",
        title: "Weld Shop",
        paragraphs: [pdfCopy.weldShop],
      },
      {
        id: "secondary-ops-capabilities",
        title: "Capabilities and Benefits",
        paragraphs: [
          "By consolidating secondary operations on-site, customers reduce lead times, improve quality control and simplify logistics. Our facilities support both prototyping and production-scale work, with flexible scheduling to match your project timelines. We work with a wide range of materials, from standard engineering plastics to aluminium, stainless steel and coated sheet metal.",
        ],
        kind: "prose",
      },
    ],
  },
  "/services/quality-testing-and-validation": {
    route: "/services/quality-testing-and-validation",
    navLabel: "Quality Assurance",
    title: "Quality Assurance",
    lede: "Documented quality systems covering process control, material inspection, in-process testing and final dispatch approval across packaging, sheet metal and injection moulding operations.",
    heroImage: "/quality/process-control.jpg",
    heroImageAlt: "Quality control at Prem Industries India Limited",
    sections: [
      {
        id: "quality-approach",
        title: "Quality Approach",
        paragraphs: [pdfCopy.quality],
      },
      {
        id: "quality-priorities",
        title: "Documented Quality Priorities",
        kind: "list",
        items: pdfCopy.qualityPolicies.map((policy) => ({ label: policy })),
      },
      {
        id: "quality-framework",
        title: "Quality Framework",
        paragraphs: [
          "Our quality management system is aligned with international standards and includes documented procedures for incoming material inspection, in-process checks at critical control points, and final product validation before dispatch. Each manufacturing division maintains its own quality laboratory equipped with testing instruments calibrated to national standards.",
        ],
        kind: "prose",
      },
      {
        id: "quality-certifications",
        title: "Certifications and Compliance",
        kind: "list",
        items: [
          { label: "ISO 9001:2015 certified quality management system" },
          { label: "Regulatory compliance for automotive, appliance and industrial sectors" },
          { label: "Material traceability from receipt through final dispatch" },
        ],
      },
    ],
  },
  "/services/oem-manufacturing": {
    route: "/services/oem-manufacturing",
    navLabel: "OEM & ODM Programs",
    title: "OEM & ODM Manufacturing Solutions | Prem Industries",
    lede: "Prem Industries is an OEM manufacturing company in India offering ODM manufacturing, contract manufacturing and third-party manufacturing services. We support custom industrial manufacturing, end-to-end manufacturing services and product engineering for appliance, consumer durable and industrial customers, with scalable production from prototype to commercial volumes.",
    heroImage: "/sheetmetal/fabrication-process.jpg",
    heroImageAlt: "OEM manufacturing at Prem Industries India Limited",
    sections: [
      {
        id: "oem-overview",
        title: "OEM & ODM Programmes",
        paragraphs: [
          "Prem Industries supports OEM and ODM customers with custom component development, prototype sampling, tooling support and volume production. The capability spans injection moulding, sheet metal fabrication and packaging applications.",
          "Customers benefit from design for manufacturability support, material selection guidance and production scaling from prototype to commercial volumes, backed by quality assurance and validation at every stage.",
          "We work closely with engineering teams from product concept through volume production, ensuring designs are optimised for manufacturing efficiency, cost control and quality consistency at scale.",
        ],
      },
      {
        id: "oem-support",
        title: "Programme Support",
        kind: "list",
        items: [
          { label: "OEM manufacturing company in India" },
          { label: "ODM manufacturing India" },
          { label: "Contract manufacturing company" },
          { label: "Third-party manufacturing services" },
          { label: "Custom industrial manufacturing" },
          { label: "Home appliance OEM manufacturer" },
          { label: "Industrial product development" },
          { label: "End-to-end manufacturing services" },
          { label: "Product engineering and manufacturing" },
          { label: "OEM appliance components" },
          { label: "Custom component manufacturing" },
          { label: "Manufacturing outsourcing India" },
        ],
      },
      {
        id: "oem-capabilities",
        title: "Manufacturing Capabilities",
        paragraphs: [
          "Our integrated manufacturing platform supports the full product lifecycle from prototype development to sustained volume production. Key capabilities include: injection moulding for plastic components, sheet metal fabrication for enclosures and structural parts, press shop operations for high-precision component cutting and forming, and secondary operations including welding, finishing and assembly. Each capability is supported by quality systems and process monitoring to ensure repeatable output across production runs.",
        ],
        kind: "prose",
      },
      {
        id: "oem-industries",
        title: "Served Industries",
        kind: "list",
        items: [
          { label: "Appliances and white goods" },
          { label: "Automotive and automotive electronics" },
          { label: "Consumer durables and electronics" },
          { label: "HVAC and climate control" },
          { label: "Industrial machinery and equipment" },
          { label: "Medical devices and healthcare" },
          { label: "Packaging and consumer products" },
        ],
      },
    ],
  },
  "/services/press-shop-services": {
    route: "/services/press-shop-services",
    navLabel: "Press Shop Services",
    title: "Sheet Metal Press Shop & Stamping | Prem Industries",
    lede: "Prem Industries operates a sheet metal press shop in India for metal stamping and precision press shop services. Our press shop covers blanking, punching, bending, forming and deep drawing with machines from 40 to 650 tons, delivering pressed metal components for white goods, automotive and industrial component supply.",
    heroImage: "/sheetmetal/press-new.jpg",
    heroImageAlt: "Press shop at Prem Industries India Limited",
    sections: [
      {
        id: "press-shop-overview",
        title: "Press Shop Services",
        paragraphs: [
          "Prem Industries' press shop converts flat sheet blanks into intricate components through stamping, pressing, piercing and forming. Housing hydraulic, mechanical and servo press systems, our shop handles part sizes ranging from small brackets to medium panel components.",
          "We support sheet metal pressing, metal blanking and punching, sheet metal bending services and deep drawing components for industrial customers who need repeatable quality and dimensional control.",
          "Our integrated press shop combines stamping, forming and fabrication capabilities under one roof, eliminating the need for external press shops and reducing component handoffs. This integrated approach improves quality consistency, shortens lead times and provides a single point of accountability for pressed component programs.",
        ],
      },
      {
        id: "press-shop-processes",
        title: "Press Shop Capabilities",
        kind: "list",
        items: [
          { label: "Metal stamping services" },
          { label: "Precision metal stamping" },
          { label: "Sheet metal pressing" },
          { label: "Mechanical press operations" },
          { label: "Hydraulic press operations" },
          { label: "Deep drawing components" },
          { label: "Metal blanking and punching" },
          { label: "Sheet metal bending services" },
          { label: "Pressed metal components" },
          { label: "Industrial press shop services" },
        ],
      },
      {
        id: "press-shop-benefits",
        title: "Why Integrated Press Shop",
        paragraphs: [
          "By consolidating press shop operations on-site, customers benefit from reduced logistics complexity, improved quality control through continuous process monitoring, and faster design-to-production cycles. Our press shop supports prototype development through production volumes, with flexible scheduling and engineering support to optimize tooling and process parameters for each component specification.",
        ],
        kind: "prose",
      },
    ],
  },
  "/services/coil-slitting": {
    route: "/services/coil-slitting",
    navLabel: "Coil Slitting",
    title: "Industrial Steel Processing Services | Prem Industries",
    lede: "Prem Industries offers industrial steel processing services in India, covering steel coil processing, slitting and cut-to-length operations. Our steel service centre supports precision steel slitting, cold rolled steel processing, galvanised steel processing and PPGI coil processing for fabrication, press shop and OEM supply chains across Delhi NCR and North India.",
    heroImage: "/sheetmetal/slitting-1.jpg",
    heroImageAlt: "Coil slitting at Prem Industries India Limited",
    sections: [
      {
        id: "coil-slitting-overview",
        title: "Coil Slitting, CTL & Shearing",
        paragraphs: [
          "Prem Industries operates coil slitting, cut-to-length (CTL) and shearing machinery for processing steel coil into narrow strips, sheets and blanks. These services support fabrication, press shop and manufacturing programmes across automotive, appliance and industrial sectors.",
          "As an industrial steel processing company, we deliver steel coil slitting services, cut-to-length steel processing and precision steel slitting for customers who need consistent gauge, tight tolerances and reliable turnaround.",
          "Our steel service centre maintains inventory of coil stocks in multiple grades and finishes, enabling just-in-time delivery to production lines and reducing storage costs for high-volume programmes.",
        ],
      },
      {
        id: "coil-slitting-machinery",
        title: "Steel Processing Capabilities",
        kind: "list",
        items: [
          { label: "Steel coil processing India" },
          { label: "Steel coil slitting services" },
          { label: "Cut to length steel processing" },
          { label: "Steel service centre India" },
          { label: "Precision steel slitting" },
          { label: "Cold rolled steel processing" },
          { label: "Galvanised steel processing" },
          { label: "PPGI coil processing" },
          { label: "Industrial steel suppliers" },
          { label: "Steel processing Delhi NCR" },
          { label: "Steel sheet processing services" },
          { label: "Steel processing for OEMs" },
        ],
      },
      {
        id: "coil-slitting-industries",
        title: "Served Industries",
        paragraphs: [
          "Our steel processing services support a diverse range of manufacturing sectors. Automotive customers rely on precision slit coils for body panels and structural components. Appliance manufacturers depend on galvanised and PPGI coils for equipment enclosures. Industrial fabricators use cut-to-length sheets for machinery components, frames and supports. OEM programmes benefit from consistent material supply and tight tolerance control across production runs.",
        ],
        kind: "prose",
      },
    ],
  },
  "/about/our-journey": {
    route: "/about/our-journey",
    navLabel: "Our Journey",
    title: "Our Journey | Prem Industries India Limited",
    lede: pdfCopy.history[0],
    keywords: [
      "Prem Industries journey",
      "company history India",
      "manufacturing heritage",
      "Prem Industries timeline",
      "packaging company history",
    ],
    heroImage: "/about/about.jpg",
    heroImageAlt: "Prem Industries manufacturing heritage journey",
    sections: [
      {
        id: "journey-timeline",
        title: "Company Timeline",
        kind: "timeline",
        items: pdfCopy.timeline.map((event) => ({ label: event.year ?? "", detail: event.event })),
      },
      {
        id: "company-history",
        title: "Our Story",
        kind: "prose",
        paragraphs: pdfCopy.history,
      },
    ],
  },
} satisfies Record<string, InfoPage>;

export type InfoRoute = keyof typeof infoPages;

export default infoPageMetadata;

export const infoPageRoutes = Object.keys(infoPages) as InfoRoute[];

export function getInfoPage(route: InfoRoute): InfoPage {
  return infoPages[route];
}

export function infoPageMetadata(route: InfoRoute): Metadata {
  const page = getInfoPage(route);
  const description = page.lede;
  const title = `${page.title} | ${pdfCopy.name}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords: page.keywords,
    alternates: { canonical: route },
    openGraph: {
      type: "website",
      siteName: pdfCopy.name,
      title,
      description,
      url: route,
      images: [{ url: page.heroImage, alt: page.heroImageAlt }],
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [page.heroImage],
    },
  };
}

