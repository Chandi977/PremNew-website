// Legacy compatibility data kept for PortfolioGrid. Live site-wide settings and
// navigation live in site.ts and navigation.ts; page content lives in pages/.

import { pdfCopy } from "./pdf-copy";

export const site = {
  name: pdfCopy.name,
  phone: pdfCopy.phone,
  phoneHref: "tel:+918447247227",
  email: "",
  tollFree: "",
  address: pdfCopy.units[0].address,
  tagline: `Established in ${pdfCopy.established}.`,
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Services",
    href: "/services",
    children: [
      { label: "Packaging Solutions", href: "/packaging" },
      { label: "OEM Manufacturing", href: "/oem-manufacturing-india" },
      { label: "Injection Moulding", href: "/injection-molding" },
      { label: "Slitting Machine", href: "/slitting-machine" },
      { label: "Shearing Machine", href: "/shearing-machine" },
      { label: "CTL Machine", href: "/ctl-machine" },
      { label: "Press Shop Services", href: "/press-shop" },
      { label: "Sheet Metal Components", href: "/sheet-metal-components" },
      { label: "Sheet Metal Fabrication", href: "/sheet-metal-fabrication" },
    ],
  },
  {
    label: "Other",
    href: "#",
    children: [
      { label: "Industrial Services", href: "/industrial-manufacturing-services" },
      { label: "Manufacturing India", href: "/manufacturing-company-india" },
      { label: "Our Clients", href: "/clients" },
      { label: "Our Principles", href: "/about/prem-group" },
      { label: "Blogs & Events", href: "/blogs" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  num: string;
  title: string;
  excerpt: string;
  image: string;
  description: string[];
  features: string[];
};

export const services: Service[] = [
  {
    slug: "packaging-solutions",
    num: "01",
    title: "Packaging Solutions",
    excerpt: pdfCopy.intro,
    image: "/img/service/single/1.jpg",
    description: [pdfCopy.intro, pdfCopy.about[1], pdfCopy.mission],
    features: pdfCopy.usps,
  },
  {
    slug: "corrugated-packaging",
    num: "02",
    title: pdfCopy.divisions[2].title,
    excerpt: pdfCopy.divisions[2].description,
    image: "/img/service/single/2.jpg",
    description: [pdfCopy.divisions[2].description, pdfCopy.divisions[2].detail, pdfCopy.about[0]],
    features: [pdfCopy.qualityPolicies[0], pdfCopy.qualityPolicies[2], pdfCopy.infrastructure],
  },
  {
    slug: "flexible-laminates-and-pouches",
    num: "03",
    title: pdfCopy.divisions[0].title,
    excerpt: pdfCopy.divisions[0].description,
    image: "/img/service/single/3.jpg",
    description: [pdfCopy.divisions[0].description, pdfCopy.divisions[0].detail, pdfCopy.researchAndDevelopment],
    features: pdfCopy.usps,
  },
  {
    slug: "offset-printed-cartons",
    num: "04",
    title: pdfCopy.divisions[1].title,
    excerpt: pdfCopy.divisions[1].description,
    image: "/img/service/single/4.jpg",
    description: [pdfCopy.divisions[1].description, pdfCopy.divisions[1].detail, pdfCopy.quality],
    features: [pdfCopy.qualityPolicies[0], pdfCopy.qualityPolicies[2], pdfCopy.qualityPolicies[3]],
  },
  {
    slug: "sheet-metal-components",
    num: "05",
    title: pdfCopy.divisions[3].title,
    excerpt: pdfCopy.divisions[3].description,
    image: "/img/service/single/5.jpg",
    description: [pdfCopy.divisions[3].description, pdfCopy.divisions[3].detail, pdfCopy.sheetMetalIntro],
    features: [pdfCopy.sheetMetalToolRoom, pdfCopy.sheetMetalInfrastructure, pdfCopy.weldShop],
  },
  {
    slug: "research-and-development",
    num: "06",
    title: "Research and Development",
    excerpt: pdfCopy.researchAndDevelopment,
    image: "/img/service/single/6.jpg",
    description: [pdfCopy.researchAndDevelopment, pdfCopy.divisions[0].detail, pdfCopy.about[3]],
    features: [pdfCopy.usps[0], pdfCopy.usps[4], pdfCopy.qualityPolicies[3]],
  },
  {
    slug: "quality-assurance",
    num: "07",
    title: "Quality Assurance",
    excerpt: pdfCopy.quality,
    image: "/img/service/single/7.jpg",
    description: [pdfCopy.quality, pdfCopy.about[3], pdfCopy.qualityPolicies.join(" ")],
    features: pdfCopy.qualityPolicies,
  },
  {
    slug: "sustainability",
    num: "08",
    title: pdfCopy.values[4],
    excerpt: pdfCopy.sustainability,
    image: "/img/service/single/8.jpg",
    description: [pdfCopy.sustainability, pdfCopy.greenInitiative, pdfCopy.history[2]],
    features: [pdfCopy.values[4], pdfCopy.usps[3], pdfCopy.greenInitiative],
  },
  {
    slug: "press-shop",
    num: "09",
    title: "Press Shop",
    excerpt: pdfCopy.pressShop[1],
    image: "/img/service/single/9.jpg",
    description: [pdfCopy.pressShop[1], pdfCopy.pressShop[2], pdfCopy.pressShop[3], pdfCopy.weldShop],
    features: [pdfCopy.sheetMetalPlantMachinery[0], pdfCopy.sheetMetalPlantMachinery[1], pdfCopy.sheetMetalPlantMachinery[2], pdfCopy.sheetMetalToolRoom],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  image: string;
  images: string[];
  excerpt: string;
  description: string[];
  facts: { label: string; value: string }[];
};

// These are PDF-backed division profiles, not invented customer case studies.
export const projects: Project[] = [
  {
    slug: "flexible-laminates-and-pouches",
    title: pdfCopy.divisions[0].title,
    category: pdfCopy.divisions[0].name,
    categorySlug: "packaging",
    image: "/img/portfolio/1.jpg",
    images: ["/img/portfolio/single/1/1.jpg","/img/portfolio/single/1/2.jpg","/img/portfolio/single/1/3.jpg","/img/portfolio/single/1/4.jpg","/img/portfolio/single/1/5.jpg","/img/portfolio/single/1/6.jpg","/img/portfolio/single/1/7.jpg","/img/portfolio/single/1/8.jpg"],
    excerpt: pdfCopy.divisions[0].description,
    description: [
      pdfCopy.divisions[0].description,
      pdfCopy.divisions[0].detail,
      pdfCopy.researchAndDevelopment,
    ],
    facts: [
      { label: "Division", value: pdfCopy.divisions[0].name },
      { label: "Location", value: pdfCopy.divisions[0].address },
    ],
  },
  {
    slug: "offset-printed-and-folding-cartons",
    title: pdfCopy.divisions[1].title,
    category: pdfCopy.divisions[1].name,
    categorySlug: "packaging",
    image: "/img/portfolio/2.jpg",
    images: ["/img/portfolio/single/2/1.jpg","/img/portfolio/single/2/2.jpg","/img/portfolio/single/2/3.jpg","/img/portfolio/single/2/4.jpg","/img/portfolio/single/2/5.jpg","/img/portfolio/single/2/6.jpg"],
    excerpt: pdfCopy.divisions[1].description,
    description: [
      pdfCopy.divisions[1].description,
      pdfCopy.divisions[1].detail,
      pdfCopy.quality,
    ],
    facts: [
      { label: "Division", value: pdfCopy.divisions[1].name },
      { label: "Location", value: pdfCopy.divisions[1].address },
    ],
  },
  {
    slug: "corrugated-packaging",
    title: pdfCopy.divisions[2].title,
    category: pdfCopy.divisions[2].name,
    categorySlug: "packaging",
    image: "/img/portfolio/3.jpg",
    images: ["/img/portfolio/single/3/1.jpg","/img/portfolio/single/3/2.jpg","/img/portfolio/single/3/3.jpg","/img/portfolio/single/3/4.jpg"],
    excerpt: pdfCopy.divisions[2].description,
    description: [
      pdfCopy.divisions[2].description,
      pdfCopy.divisions[2].detail,
      pdfCopy.about[0],
    ],
    facts: [
      { label: "Division", value: pdfCopy.divisions[2].name },
      { label: "Location", value: pdfCopy.divisions[2].address },
    ],
  },
  {
    slug: "sheet-metal-and-components",
    title: pdfCopy.divisions[3].title,
    category: pdfCopy.divisions[3].name,
    categorySlug: "sheet-metal",
    image: "/img/portfolio/4.jpg",
    images: ["/img/portfolio/single/4/1.jpg","/img/portfolio/single/4/2.jpg","/img/portfolio/single/4/3.jpg","/img/portfolio/single/4/4.jpg"],
    excerpt: pdfCopy.divisions[3].description,
    description: [
      pdfCopy.divisions[3].description,
      pdfCopy.divisions[3].detail,
      pdfCopy.sheetMetalIntro,
    ],
    facts: [
      { label: "Division", value: pdfCopy.divisions[3].name },
      { label: "Location", value: pdfCopy.divisions[3].address },
      { label: "Tool Room", value: pdfCopy.sheetMetalToolRoom },
    ],
  },
];

export type BlogPost = { slug: string; title: string; date: string; day: string; month: string; year: string; author: string; category: string; image: string; excerpt: string; body: string[]; quote?: string };
export const posts: BlogPost[] = [
  {
    slug: "prem-industries-india-limited-is-established",
    title: pdfCopy.timeline[0].event,
    date: pdfCopy.timeline[0].year, day: "", month: "", year: pdfCopy.timeline[0].year,
    author: pdfCopy.name, category: "Company", image: "/img/blog/1.jpg",
    excerpt: pdfCopy.timeline[0].event,
    body: [pdfCopy.timeline[0].event, pdfCopy.about[0]],
    quote: pdfCopy.mission,
  },
  {
    slug: "first-corrugation-machine-and-dabur-india",
    title: pdfCopy.timeline[1].event,
    date: pdfCopy.timeline[1].year, day: "", month: "", year: pdfCopy.timeline[1].year,
    author: pdfCopy.name, category: "Company", image: "/img/blog/2.jpg",
    excerpt: pdfCopy.timeline[1].event,
    body: [pdfCopy.timeline[1].event, pdfCopy.history[1]],
    quote: pdfCopy.vision,
  },
  {
    slug: "offset-printing-setup-installed",
    title: pdfCopy.timeline[2].event,
    date: pdfCopy.timeline[2].year, day: "", month: "", year: pdfCopy.timeline[2].year,
    author: pdfCopy.name, category: "Company", image: "/img/blog/3.jpg",
    excerpt: pdfCopy.timeline[2].event,
    body: [pdfCopy.timeline[2].event, pdfCopy.history[0]],
    quote: pdfCopy.mission,
  },
  {
    slug: "tailor-made-flexible-packaging-solutions",
    title: pdfCopy.timeline[6].event,
    date: pdfCopy.timeline[6].year, day: "", month: "", year: pdfCopy.timeline[6].year,
    author: pdfCopy.name, category: "Company", image: "/img/blog/4.jpg",
    excerpt: pdfCopy.timeline[6].event,
    body: [pdfCopy.timeline[6].event, pdfCopy.divisions[0].detail],
    quote: pdfCopy.vision,
  },
];

export const principles = [
  { num: "01.", title: pdfCopy.values[0], text: pdfCopy.about[3] },
  { num: "02.", title: pdfCopy.values[1], text: pdfCopy.quality },
  { num: "03.", title: pdfCopy.values[2], text: pdfCopy.researchAndDevelopment },
  { num: "04.", title: pdfCopy.values[3], text: pdfCopy.mission },
  { num: "05.", title: pdfCopy.values[4], text: pdfCopy.sustainability },
];

export const projectCategories = ["All Projects"];
