// Single source for the Prem Industries desktop and mobile menus.
//
// Navigation taxonomy (one job per page):
//
//   About Us      = who Prem Industries is (corporate identity)
//   Businesses    = what Prem Industries does (commercial divisions)
//   Capabilities  = how each business does it (processes, machinery, tech)
//   Industries    = who/application it does it for (customer markets)
//   Media Centre  = company updates and knowledge resources
//
// Every internal route stays on this site and is rendered with next/link.
// External routes are rendered as real anchors with safe new-tab attributes.

import { infoPages } from "@/lib/info-pages";

export type InternalNavLink = {
  kind?: "link";
  label: string;
  href: `/${string}`;
  external?: false;
};

export type ExternalNavLink = {
  kind?: "link";
  label: string;
  href: `https://${string}`;
  external: true;
};

export type TextNavEntry = {
  kind: "text";
  label: string;
};

export type NavLink = InternalNavLink | ExternalNavLink;
export type NavGroupLink = NavLink | TextNavEntry;

export type NavGroup = {
  kind: "group";
  heading: string;
  href: `/${string}`;
  links: NavGroupLink[];
  subGroups?: NavGroup[];
  readMore?: string;
  textOnly?: boolean;
};

export type NavChild = NavLink | NavGroup;

export type NavItem = InternalNavLink & {
  className?: string;
  subMenuClassName?: string;
  children?: NavChild[];
  footerLink?: NavLink;
};

const internalLink = (
  label: string,
  href: `/${string}`,
): InternalNavLink => ({ label, href });

const externalLink = (
  label: string,
  href: `https://${string}`,
): ExternalNavLink => ({ label, href, external: true });

const infoLink = (route: keyof typeof infoPages): InternalNavLink =>
  internalLink(infoPages[route].navLabel, route);

const textItem = (label: string): TextNavEntry => ({
  kind: "text",
  label,
});

const group = (
  heading: string,
  href: `/${string}`,
  links: NavGroupLink[],
  subGroups?: NavGroup[],
  readMore?: string,
  textOnly?: boolean,
): NavGroup => ({ kind: "group", heading, href, links, subGroups, readMore, textOnly });

export const premIndustriesNav: NavItem[] = [
  // Logo links to / (handled in header); no separate "Home" text item on desktop.
  {
    label: "About Us",
    href: "/about",
    children: [
      internalLink("Company Overview", "/about"),
      internalLink("Our Journey", "/about/our-journey"),
      internalLink("Our Principles", "/about/growth-and-investment"),
      internalLink("Our Units", "/locations"),
      internalLink("Our Clients", "/clients"),
    ],
  },
  {
    label: "BUSINESSES",
    href: "/products",
    className: "products-nav-item",
    subMenuClassName: "sub-menu products-nav-menu",
    footerLink: internalLink("Explore Our Businesses", "/products"),
    children: [
      group("Packaging", "/products/packaging-solutions", [
        internalLink("Corrugated Boxes", "/products/corrugated-boxes"),
        internalLink("Flexible Laminates & Pouches", "/products/flexible-laminates-pouches"),
        internalLink("Offset Printed Cartons / Folding Cartons", "/products/offset-printed-cartons-folding-cartons"),
        internalLink("Retort Packaging", "/products/retort-packaging"),
        internalLink("Luxury Rigid Boxes", "/products/rigid-boxes"),
        internalLink("Paper Mailer Bags", "/products/paper-mailer-bags"),
        internalLink("2 Ply Corrugated Mailer Bags", "/products/2-ply-corrugated-mailer-bags"),
        internalLink("BOPP & Paper Tapes", "/products/packpro-tapes"),
        internalLink("Label Stock", "/products/rollabel-labels"),
      ], undefined, "https://prempackaging.com"),
      group("Injection Moulding", "/injection-molding", [
        internalLink("Custom Injection Moulding", "/injection-molding/custom-injection-moulding"),
        internalLink("Mould Design & Engineering", "/services/mould-design-and-development"),
        internalLink("Secondary Operations", "/services/secondary-operations"),
        internalLink("Quality Assurance", "/services/quality-testing-and-validation"),
        internalLink("Consumer Durable Components", "/injection-molding/consumer-durable-components"),
        internalLink("Material Handling & Logistics Components", "/injection-molding/material-handling-logistics"),
        internalLink("OEM / ODM Programs", "/services/oem-manufacturing"),
      ]),
      group("Sheet Metal & Steel", "/sheet-metal-components", [
        internalLink("Sheet Metal Fabrication", "/sheet-metal-components/sheet-metal-fabrication"),
        internalLink("Press Shop Services", "/services/press-shop-services"),
        internalLink("Coil Slitting, CTL & Shearing", "/services/coil-slitting"),
        internalLink("Structural Steel", "/steel-trading/structural-steel"),
        internalLink("Bars & Flats", "/steel-trading/bars-flats"),
        internalLink("Plates & Sheets", "/steel-trading/plates-sheets"),
        internalLink("Pipes & Hollow Sections", "/steel-trading/pipes-hollow-sections"),
        internalLink("Coils / Processed Steel", "/steel-trading/coils-processed-steel"),
      ]),
      group("Other Group Businesses", "/sectors", [], [
        group("Steel Trading Businesses", "/steel-trading/steel-trading-businesses", [
          textItem("Mangaldeep Steels"),
          textItem("Premhari"),
          textItem("PH Steels"),
          textItem("Dream Metplast"),
        ], undefined, undefined, true),
        group("Retail Sector", "/sectors/retail", [
          textItem("Prem Paints"),
          textItem("Nourishing Foods"),
          textItem("Prem Shanti"),
          textItem("Prem Pigments"),
        ], undefined, undefined, true),
        group("Construction Sector", "/sectors/construction", [
          textItem("Ved Kranti Constructions"),
        ], undefined, undefined, true),
      ], undefined, true),
    ],
  },
  {
    label: "Capabilities",
    href: "/infrastructure",
    children: [
      internalLink("Infrastructure", "/infrastructure"),
      internalLink("Research & Development", "/research-and-development"),
      internalLink("Quality & Compliance", "/quality"),
      internalLink("Packaging & Printing", "/services/corrugated-structural-design-and-sampling"),
      internalLink("Injection Moulding Services", "/injection-molding/custom-injection-moulding"),
      internalLink("Sheet Metal Fabrication", "/sheet-metal-components/sheet-metal-fabrication"),
      internalLink("Press Shop Services", "/services/press-shop-services"),
      internalLink("Coil Slitting, CTL & Shearing", "/services/coil-slitting"),
      internalLink("OEM & ODM Solutions", "/services/oem-manufacturing"),
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      internalLink("Consumer Durables & Appliances", "/industries#consumer-durables-appliances"),
      internalLink("E-commerce & Logistics", "/industries#ecommerce-logistics"),
      internalLink("Automotive & Mobility", "/industries#automotive-mobility"),
      internalLink("FMCG & Food", "/industries#fmcg-food"),
      internalLink("Electronics & Electrical", "/industries#electronics-electrical"),
      internalLink("Industrial & Infrastructure", "/industries#industrial-infrastructure"),
    ],
  },
  {
    label: "Media Centre",
    href: "/blogs",
    children: [
      internalLink("Blogs & Insights", "/blogs"),
      internalLink("News & Events", "/blogs#news-events"),
      internalLink("Downloads & Catalogues", "/blogs#downloads-catalogues"),
      internalLink("Case Studies", "/clients"),
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

// Backwards-compatible export name used by existing components.
export const industifyNav = premIndustriesNav;
