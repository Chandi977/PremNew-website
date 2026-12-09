// Infrastructure page: structured data configuration for manufacturing
// units, technology slides, locations, gallery and statistics.
//
// All image paths reference existing assets in the public directory.
// No asset paths or manufacturing statistics are invented here.

export interface ManufacturingUnit {
  id: string;
  number: string;
  title: string;
  division: string;
  layout: "image-left" | "content-left";
  content: string;
  capabilities: string[];
  location: string;
  ctaLabel: string;
  ctaHref: string;
  anchor: string;
  images: Array<{ src: string; alt: string }>;
  stats?: Array<{ label: string; value: string }>;
}

export interface TechnologySlide {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

export interface LocationItem {
  id: string;
  unit: string;
  division: string;
  address: string;
  lat: number;
  lng: number;
  image: { src: string; alt: string };
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

// ---------------------------------------------------------------------------
// Manufacturing units (four specialised facilities)
// ---------------------------------------------------------------------------

export const manufacturingUnits: ManufacturingUnit[] = [
  {
    id: "unit-01",
    number: "Unit 01",
    title: "Flexible Packaging Division",
    division: "Flexible Packaging",
    layout: "image-left",
    content:
      "Our flexible packaging manufacturing facility in Ghaziabad integrates extrusion lamination, printing, slitting and converting processes under one roof. The facility supports customised packaging requirements across food, pharmaceutical, personal care, household and courier industries.",
    capabilities: [
      "Extrusion lamination",
      "Printing and converting",
      "Film slitting",
      "Flexible pouch manufacturing",
      "Customised multilayer packaging",
    ],
    location:
      "C-209, Bulandshahar Road, Industrial Area, Ghaziabad, Uttar Pradesh – 201009.",
    ctaLabel: "Explore Flexible Packaging",
    ctaHref: "/products/flexible-laminates-pouches",
    anchor: "unit-01",
    images: [
      {
        src: "/unit/Unit1.png",
        alt: "Flexible packaging manufacturing facility exterior at Prem Industries India Limited, Ghaziabad",
      },
      {
        src: "/sheetmetal/about.jpg",
        alt: "Flexible packaging production floor at Prem Industries India Limited",
      },
      {
        src: "/sheetmetal/infrastructure/1.jpg",
        alt: "Flexible packaging converting machinery at Prem Industries India Limited",
      },
    ],
  },
  {
    id: "unit-02",
    number: "Unit 02",
    title: "Duplex Boxes & Folding Cartons",
    division: "Paperboard Packaging",
    layout: "content-left",
    content:
      "Our paperboard packaging manufacturing facility combines modern production technology with specialised converting capabilities to manufacture folding cartons, duplex boxes, multipacks and labels.\n\nThe facility focuses on production consistency, process improvement and customised packaging solutions.",
    capabilities: [
      "Folding carton manufacturing",
      "Duplex box manufacturing",
      "Paperboard converting",
      "Multipack packaging",
      "Label manufacturing",
    ],
    location:
      "22/12, South Side G.T. Road, Industrial Area, Ghaziabad, Uttar Pradesh – 201009.",
    ctaLabel: "Explore Paperboard Packaging",
    ctaHref: "/products/offset-printed-cartons-folding-cartons",
    anchor: "unit-02",
    images: [
      {
        src: "/unit/Unit-2.jpg.jpeg",
        alt: "Duplex boxes and folding cartons facility exterior at Prem Industries India Limited, Ghaziabad",
      },
      {
        src: "/sheetmetal/infrastructure/2.jpg",
        alt: "Paperboard converting line at Prem Industries India Limited",
      },
      {
        src: "/img/products/offset-printed-cartons-folding-cartons.jpg",
        alt: "Printed folding cartons at Prem Industries India Limited",
      },
    ],
  },
  {
    id: "unit-03",
    number: "Unit 03",
    title: "Corrugated Packaging Division",
    division: "Corrugated Packaging",
    layout: "image-left",
    content:
      "Our vertically integrated corrugated packaging facility in Greater Noida combines specialised manufacturing machinery and converting capabilities to support industrial, protective and transportation packaging requirements.\n\nThe facility is designed to accommodate diverse packaging specifications and large-scale manufacturing requirements.",
    capabilities: [
      "Corrugated board manufacturing",
      "Corrugated box converting",
      "Industrial packaging",
      "Custom structural packaging",
      "Bulk manufacturing",
    ],
    location:
      "Plot No. 32, Ecotech XII, Greater Noida, Uttar Pradesh – 201301.",
    ctaLabel: "Explore Corrugated Packaging",
    ctaHref: "/products/corrugated-boxes",
    anchor: "unit-03",
    images: [
      {
        src: "/unit/Unit3.png",
        alt: "Corrugated packaging facility exterior at Prem Industries India Limited, Greater Noida",
      },
      {
        src: "/sheetmetal/infrastructure/3.jpg",
        alt: "Corrugated board manufacturing line at Prem Industries India Limited",
      },
      {
        src: "/img/products/corrugated-boxes.jpg",
        alt: "Corrugated boxes at Prem Industries India Limited",
      },
    ],
  },
  {
    id: "unit-04",
    number: "Unit 04",
    title: "Sheet Metal Components Division",
    division: "Sheet Metal Components",
    layout: "content-left",
    content:
      "Developed as a greenfield manufacturing project in Dadri, our sheet metal components facility integrates metal processing, industrial pressing, welding and in-house tooling infrastructure.\n\nThe facility supports precision component manufacturing and diverse industrial engineering requirements.",
    capabilities: [
      "Steel coil processing",
      "Sheet metal pressing and forming",
      "Precision component manufacturing",
      "MIG, TIG, ARC and spot welding",
      "In-house tool room",
    ],
    stats: [
      { label: "Land Area", value: "22,000 m²" },
      { label: "Built-up Area", value: "4.5 Lakh sq. ft." },
      { label: "Documented Press Range", value: "40–650 Tonnes" },
      { label: "Power Backup", value: "100%" },
    ],
    location:
      "Dadri Bypass Road, Village Chithera, Dadri, Gautam Buddh Nagar, Uttar Pradesh – 203207.",
    ctaLabel: "Explore Sheet Metal Manufacturing",
    ctaHref: "/sheet-metal-components",
    anchor: "unit-04",
    images: [
      {
        src: "/unit/Unit4.png",
        alt: "Sheet metal components facility exterior at Prem Industries India Limited, Dadri",
      },
      {
        src: "/img/products/sheet-about.jpg",
        alt: "Sheet metal processing at Prem Industries India Limited",
      },
      {
        src: "/img/products/sheet-press.jpg",
        alt: "Press shop at Prem Industries India Limited",
      },
      {
        src: "/img/products/sheet-weld.jpg",
        alt: "Weld shop at Prem Industries India Limited",
      },
      {
        src: "/img/products/sheet-tool.jpg",
        alt: "In-house tool room at Prem Industries India Limited",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Infrastructure overview statistics
// ---------------------------------------------------------------------------

export const infrastructureStats = [
  { value: "1977", label: "Established" },
  { value: "04", label: "Manufacturing Units" },
  { value: "03", label: "Industrial Locations" },
];

// ---------------------------------------------------------------------------
// Manufacturing technology & capabilities carousel slides
// ---------------------------------------------------------------------------

export const technologySlides: TechnologySlide[] = [
  {
    id: "printing-converting",
    title: "Printing & Converting",
    description:
      "Integrated printing, lamination and material converting infrastructure for packaging applications.",
    src: "/sheetmetal/infrastructure/4.jpg",
    alt: "Printing and converting line at Prem Industries India Limited",
  },
  {
    id: "corrugation-technology",
    title: "Corrugation Technology",
    description:
      "Specialised corrugated board manufacturing and converting capabilities.",
    src: "/sheetmetal/infrastructure/5.jpg",
    alt: "Corrugation technology at Prem Industries India Limited",
  },
  {
    id: "steel-processing",
    title: "Steel Processing",
    description:
      "Steel coil processing and cut-to-length operations for fabrication and press shop supply.",
    src: "/img/products/sheet-infra-1.jpg",
    alt: "Steel processing at Prem Industries India Limited",
  },
  {
    id: "press-shop",
    title: "Press Shop",
    description:
      "Industrial pressing infrastructure supporting precision sheet metal component manufacturing.",
    src: "/img/products/sheet-press.jpg",
    alt: "Press shop at Prem Industries India Limited",
  },
  {
    id: "weld-shop",
    title: "Weld Shop",
    description:
      "MIG, TIG, ARC and spot welding capabilities for industrial components.",
    src: "/img/products/sheet-weld.jpg",
    alt: "Weld shop at Prem Industries India Limited",
  },
  {
    id: "tool-room",
    title: "In-house Tool Room",
    description:
      "Milling, drilling, grinding and tooling maintenance infrastructure.",
    src: "/img/products/sheet-tool.jpg",
    alt: "In-house tool room at Prem Industries India Limited",
  },
];

// ---------------------------------------------------------------------------
// Manufacturing locations (map + list)
// ---------------------------------------------------------------------------

export const manufacturingLocations: LocationItem[] = [
  {
    id: "location-01",
    unit: "Unit 01",
    division: "Flexible Packaging Division",
    address:
      "C-209, Bulandshahar Road, Industrial Area, Ghaziabad, Uttar Pradesh – 201009.",
    lat: 28.6692,
    lng: 77.4538,
    image: {
      src: "/unit/Unit1.png",
      alt: "Unit 01 Flexible Packaging Division, Ghaziabad",
    },
  },
  {
    id: "location-02",
    unit: "Unit 02",
    division: "Duplex Boxes & Folding Cartons",
    address:
      "22/12, South Side G.T. Road, Industrial Area, Ghaziabad, Uttar Pradesh – 201009.",
    lat: 28.6701,
    lng: 77.4497,
    image: {
      src: "/unit/Unit-2.jpg.jpeg",
      alt: "Unit 02 Duplex Boxes & Folding Cartons, Ghaziabad",
    },
  },
  {
    id: "location-03",
    unit: "Unit 03",
    division: "Corrugated Packaging Division",
    address:
      "Plot No. 32, Ecotech XII, Greater Noida, Uttar Pradesh – 201301.",
    lat: 28.4663,
    lng: 77.5032,
    image: {
      src: "/unit/Unit3.png",
      alt: "Unit 03 Corrugated Packaging Division, Greater Noida",
    },
  },
  {
    id: "location-04",
    unit: "Unit 04",
    division: "Sheet Metal Components Division",
    address:
      "Dadri Bypass Road, Village Chithera, Dadri, Gautam Buddh Nagar, Uttar Pradesh – 203207.",
    lat: 28.5682,
    lng: 77.5602,
    image: {
      src: "/unit/Unit4.png",
      alt: "Unit 04 Sheet Metal Components Division, Dadri",
    },
  },
];

// ---------------------------------------------------------------------------
// Infrastructure gallery
// ---------------------------------------------------------------------------

export const infrastructureGallery: GalleryItem[] = [
  {
    id: "gallery-01",
    src: "/sheetmetal/best.jpg",
    alt: "Aerial view of Prem Industries manufacturing facility",
    category: "Factory exterior",
  },
  {
    id: "gallery-02",
    src: "/unit/Unit1.png",
    alt: "Unit 01 flexible packaging facility exterior",
    category: "Factory exterior",
  },
  {
    id: "gallery-03",
    src: "/unit/Unit3.png",
    alt: "Unit 03 corrugated packaging facility exterior",
    category: "Factory exterior",
  },
  {
    id: "gallery-04",
    src: "/sheetmetal/about.jpg",
    alt: "Production floor at Prem Industries manufacturing facility",
    category: "Production floor",
  },
  {
    id: "gallery-05",
    src: "/img/products/sheet-fabrication.jpg",
    alt: "Sheet metal fabrication production line",
    category: "Production floor",
  },
  {
    id: "gallery-06",
    src: "/sheetmetal/infrastructure/4.jpg",
    alt: "Flexible packaging machinery at Prem Industries India Limited",
    category: "Packaging machinery",
  },
  {
    id: "gallery-07",
    src: "/sheetmetal/infrastructure/5.jpg",
    alt: "Corrugated packaging machinery at Prem Industries India Limited",
    category: "Packaging machinery",
  },
  {
    id: "gallery-08",
    src: "/img/products/sheet-press.jpg",
    alt: "Press shop at Prem Industries India Limited",
    category: "Press shop",
  },
  {
    id: "gallery-09",
    src: "/img/products/sheet-weld.jpg",
    alt: "Weld shop at Prem Industries India Limited",
    category: "Weld shop",
  },
  {
    id: "gallery-10",
    src: "/img/products/sheet-tool.jpg",
    alt: "In-house tool room at Prem Industries India Limited",
    category: "Tool room",
  },
  {
    id: "gallery-11",
    src: "/quality/hero-inspection.jpg",
    alt: "Quality inspection at Prem Industries India Limited",
    category: "Quality inspection",
  },
  {
    id: "gallery-12",
    src: "/quality/process-control.jpg",
    alt: "Process control inspection at Prem Industries India Limited",
    category: "Quality inspection",
  },
  {
    id: "gallery-13",
    src: "/sheetmetal/sustainability.jpg",
    alt: "Solar infrastructure at Prem Industries manufacturing facility",
    category: "Solar infrastructure",
  },
  {
    id: "gallery-14",
    src: "/home/Sustainability.jpg",
    alt: "Renewable energy solar panels at Prem Industries India Limited",
    category: "Solar infrastructure",
  },
];
