import type { Metadata } from "next";

import { PackagingSolutionsPage } from "@/components/products/PackagingSolutionsPage";
import { ProductDetailPage } from "@/components/products/ProductDetailPage";
import catalog from "@/app/_shared/content/product-catalog.json";
import { defaultKeywordsFor } from "@/app/_shared/seo";
import SeoPageScripts from "@/components/common/SeoPageScripts";

type Props = { params: Promise<{ slug: string }> };

type ProductSeo = { title: string; description: string; keywords?: string[] };

const productMetadata: Record<string, ProductSeo> = {
  "packaging-solutions": {
    title: "Packaging Manufacturer in India | Custom Packaging Solutions | Prem Industries",
    description: "Prem Industries India Limited provides packaging solutions for businesses that need dependable production, repeat ordering and a broad choice of formats from one manufacturing partner. The company's established packaging portfolio includes corrugated boxes, offset-printed and folding cartons, flexible packaging, rigid boxes, paper bags, labels, tapes and specialised packaging formats. Its packaging business serves commercial requirements across FMCG, retail, e-commerce, food, personal care, industrial and related applications.",
    keywords: [
      "packaging manufacturer India",
      "custom packaging solutions India",
      "corrugated boxes manufacturer India",
      "flexible packaging manufacturer India",
      "rigid boxes India",
      "packaging tape manufacturer",
      "label manufacturer in India",
      "retort pouch manufacturer",
      "food packaging manufacturer in India",
      "ecommerce packaging manufacturer",
      "Prem Industries packaging",
    ],
  },
  "sheet-metal-fabrication": {
    title: "Sheet Metal Components | Prem Industries",
    description: "Our sheet metal component capability includes alloyed steel single and double crank shaft with reverse operation and pneumatic presses, 45 MT to 315 MT machines, servo de-coiler units, powder coating and a complete tool room facility.",
    keywords: [
      "Sheet Metal Components Manufacturer in India",
      "Precision Sheet Metal Components Manufacturer",
      "Custom Sheet Metal Components Manufacturer",
      "OEM Sheet Metal Components Manufacturer",
      "Pressed Sheet Metal Components Manufacturer",
      "Sheet metal parts manufacturer in Delhi NCR",
      "OEM sheet metal supplier in Delhi NCR",
      "Automotive Sheet Metal Components Manufacturer",
      "Appliance Sheet Metal Parts Manufacturer",
      "Sheet metal parts for consumer appliances",
      "Electronics Sheet Metal Enclosure Manufacturer",
      "Sheet metal housing for electronics",
      "Custom electronics enclosure manufacturer",
      "Construction Sheet Metal Components Manufacturer",
      "Industrial Sheet Metal Components Manufacturer",
      "Heavy duty sheet metal components",
      "Custom industrial sheet metal parts",
      "Industrial equipment sheet metal manufacturer",
      "Sheet metal press shop services",
      "Prem Industries sheet metal",
    ],
  },
  "injection-moulding-systems": {
    title: "Plastic Injection Moulding | Prem Industries",
    description: "Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.",
    keywords: [
      "injection moulding manufacturer India",
      "plastic injection moulding India",
      "OEM plastic components manufacturer",
      "Prem Industries injection moulding",
    ],
  },
  "chimney-odm": {
    title: "Now Entering Chimney and ODM Segment | Prem Industries",
    description: "Innovation-led chimney solutions built for modern kitchens.",
    keywords: [
      "Modern Chimney manufacturers in India",
      "Buy smart Kitchen Chimney in India",
      "Top Chimney manufacturers in India",
      "Best kitchen chimney in India",
      "chimney for modular kitchen",
      "OEM kitchen chimney supplier",
      "chimney solutions India",
      "ODM manufacturing India",
      "Prem Industries chimney",
    ],
  },
  "corrugated-boxes": {
    title: "Corrugated Boxes | Prem Industries",
    description: "We box the best so it unboxes the best. What makes a corrugated packaging the best? We believe its high grade material technology, quality, research and machinery. We are delivering packages of excellence in the form of 3/5/7 Ply Corrugated Box, Fruit Trays, Bins, Corrugated Pallets, Pizza Boxes/E Fluted Cartons, PDQ/Displays and more. The use of advanced machinery and well curated processes make our packaging stand out.",
    keywords: [
      "corrugated box manufacturer",
      "custom corrugated boxes",
      "printed corrugated boxes",
      "corrugated packing service",
      "Corrugated Packaging solutions",
      "Corrugated Containers manufacturers",
      "Eco-friendly Corrugated Containers",
      "packaging manufacturer India",
    ],
  },
  "offset-printed-cartons-folding-cartons": {
    title: "Offset Printed Cartons/Folding Cartons | Prem Industries",
    description: "We have the greatest workforce and equipment to create specialised folding cartons for a variety of product categories and marketplaces. We provide customised folding cartons with top-notch printing options.",
    keywords: [
      "offset printed carton manufacturer",
      "folding cartons manufacturer in India",
      "printed cartons manufacturer",
      "custom folding cartons India",
    ],
  },
  "flexible-laminates-pouches": {
    title: "Flexible Laminates & Pouches | Prem Industries",
    description: "Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.",
    keywords: [
      "flexible packaging manufacturer in India",
      "printed flexible packaging",
      "flexible laminates India",
      "pouches manufacturer India",
      "Prem Industries flexible packaging",
    ],
  },
  "retort-packaging": {
    title: "Retort Packaging | Prem Industries",
    description: "Retort packaging is making life easier! Our pouches are heat-resistant laminated plastic, semi-rigid, flexible packages that are well-designed, resource-efficient and space-efficient. They are best suitable for keeping products like soups, pasta, rice, sauces, and cook-in-a-bag meals sealed and sterilized in these pouches with a maximum temperature of 121°C.",
    keywords: [
      "retort pouch manufacturer",
      "flexible retort packaging",
      "retort packaging India",
      "heat resistant packaging India",
      "Prem Industries retort packaging",
    ],
  },
  "rigid-boxes": {
    title: "Luxury Rigid Boxes | Prem Industries",
    description: "We are engaged in manufacturing and supplying stiff firm Luxury Rigid Boxes for decades. Carrying huge volumes of industrial expertise is desired nowadays and reflects in our boxes' eternal sheen and class attached to them.",
    keywords: [
      "rigid box manufacturer in India",
      "luxury rigid packaging",
      "luxury rigid boxes India",
      "rigid boxes manufacturer India",
      "premium packaging boxes India",
      "Prem Industries rigid boxes",
    ],
  },
  "paper-mailer-bags": {
    title: "Paper Mailer Bags | Prem Industries",
    description: "Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel & freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments.",
    keywords: [
      "paper mailer bag manufacturer",
      "eco friendly shipping bags",
      "paper carry bag manufacturer",
      "printed paper carry bags",
      "shopping carry bags",
      "e-com paper bags manufacturer",
      "paper mailer bags India",
      "mailer bags manufacturer India",
      "ecommerce packaging India",
      "Prem Industries paper mailer bags",
    ],
  },
  "2-ply-corrugated-mailer-bags": {
    title: "2 Ply Corrugated Mailer Bags | Prem Industries",
    description: "We deliver high-quality corrugated mailer bags that are innovative, 100% recyclable, and a great alternative to polythene mailing bags. They are manufactured with advanced machinery and material technology.",
    keywords: [
      "2 ply corrugated mailer bags",
      "ecommerce corrugated mailers",
      "corrugated mailer bags India",
      "recyclable mailer bags India",
      "polythene alternative packaging India",
      "Prem Industries corrugated mailer bags",
    ],
  },
  "packpro-tapes": {
    title: "BOPP and Paper Tapes | Prem Industries",
    description: "We present BOPP & paper tapes with high holding power and reliable case-sealing capabilities. Our tapes adhere well to fiberboard, paper, film, and a variety of other substrates by reflecting excellent grip.",
    keywords: [
      "packaging tape manufacturer",
      "paper packaging tape",
      "PackPro Carry Handle Tape",
      "carry handle tape manufacturer",
      "peel and seal bags manufacturer",
      "void tape manufacturer",
      "tamper evident tape manufacturer",
      "BOPP tapes India",
      "paper tapes manufacturer India",
      "case sealing tapes India",
      "Prem Industries packaging tapes",
    ],
  },
  "rollabel-labels": {
    title: "Label Stock | Prem Industries",
    description: "Prem has always believed in bringing better ideas to the surface through technology. Introducing our new label stock line. Our label stock is an amalgamation of laminate & paper.",
    keywords: [
      "label manufacturer in India",
      "chromo label manufacturer",
      "direct thermal labels",
      "Labels with Multi-ups",
      "multi up label manufacturer",
      "label stock India",
      "label manufacturer India",
      "packaging labels India",
      "Prem Industries label stock",
    ],
  },
  "consumer-durables-components": {
    title: "Consumer Durables | Prem Industries",
    description: "AC components, cooler parts, appliance housings, and repeat-use home appliance parts.",
    keywords: [
      "consumer durables components India",
      "appliance housings manufacturer India",
      "plastic components consumer durables India",
      "Prem Industries consumer durables",
    ],
  },
  "ecommerce-logistics-components": {
    title: "E-commerce & Logistics Solutions | Prem Industries",
    description: "Durable pallets, storage bins, and totes designed for heavy-duty operations.",
    keywords: [
      "ecommerce packaging India",
      "logistics components India",
      "plastic pallets manufacturer India",
      "Prem Industries logistics components",
    ],
  },
  "custom-moulded-components": {
    title: "Custom Components | Prem Industries",
    description: "Tailored moulding solutions engineered to meet product-specific industry requirements.",
    keywords: [
      "custom plastic components India",
      "custom moulded components manufacturer",
      "OEM plastic parts India",
      "Prem Industries custom components",
    ],
  },
  "cooler-components": {
    title: "Cooler Components | Prem Industries",
    description: "We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.",
    keywords: [
      "cooler components India",
      "cooler parts manufacturer India",
      "appliance cooler components India",
      "Prem Industries cooler components",
    ],
  },
  "industrial-plastic-pallets": {
    title: "Industrial Plastic Pallets | Prem Industries",
    description: "Heavy-duty, hygienic, rackable, and nestable injection-moulded plastic pallets manufactured by Prem Industries for automated warehousing and export logistics.",
    keywords: [
      "industrial plastic pallets India",
      "plastic pallets manufacturer India",
      "warehouse pallets India",
      "Prem Industries plastic pallets",
    ],
  },
  "industrial-plastic-crates": {
    title: "Industrial Plastic Crates | Prem Industries",
    description: "Solid-wall, perforated, Euro-standard, and collapsible industrial plastic crates engineered by Prem Industries for automotive, retail, FMCG, and cold-chain handling.",
    keywords: [
      "industrial plastic crates India",
      "plastic crates manufacturer India",
      "Euro standard crates India",
      "Prem Industries plastic crates",
    ],
  },
  "modular-part-bins": {
    title: "Modular Part Bins | Prem Industries",
    description: "Open-front stackable and louvre-mounted modular plastic part bins by Prem Industries for assembly lines, spare parts storage, and MRO inventory.",
    keywords: [
      "modular part bins India",
      "plastic storage bins India",
      "assembly line bins India",
      "Prem Industries part bins",
    ],
  },
  "attached-lid-tote-bins": {
    title: "Attached-Lid Tote Bins | Prem Industries",
    description: "Tamper-evident stack-and-nest attached-lid plastic tote bins manufactured by Prem Industries for e-commerce fulfillment, pharma, and retail distribution.",
    keywords: [
      "attached lid tote bins India",
      "plastic tote bins manufacturer India",
      "tamper evident bins India",
      "Prem Industries tote bins",
    ],
  },
  "precision-plastic-spools": {
    title: "Precision Plastic Spools | Prem Industries",
    description: "High-concentricity injection-moulded plastic spools, bobbins, and reels by Prem Industries for wire, cable, welding wire, optical fibre, and textile winding.",
    keywords: [
      "plastic spools India",
      "plastic bobbins manufacturer India",
      "wire cable spools India",
      "Prem Industries plastic spools",
    ],
  },
  "colour-coated-steel-ppgi-ppgl": {
    title: "Colour-Coated Steel (PPGI / PPGL) | Prem Industries",
    description: "Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets supplied by Prem Industries for roofing, cladding, appliances, and enclosures.",
    keywords: [
      "colour coated steel India",
      "PPGI PPGL steel coils India",
      "pre painted galvanized steel India",
      "Prem Industries colour coated steel",
    ],
  },
  "galvalume-stainless-steel": {
    title: "Galvalume & Stainless Steel | Prem Industries",
    description: "Aluminium-zinc coated Galvalume and industrial stainless steel coils, sheets, and processed sections supplied by Prem Industries for corrosion-resistant fabrication.",
    keywords: [
      "galvalume steel India",
      "stainless steel coils India",
      "corrosion resistant steel India",
      "Prem Industries galvalume stainless steel",
    ],
  },
};

export function generateStaticParams() {
  return catalog.products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = catalog.products.find((item) => item.slug === slug);
  const seo = productMetadata[slug];

  if (!product) return {};

  return {
    title: seo?.title ?? `${product.name} | Prem Industries`,
    description: seo?.description ?? product.short,
    keywords: seo?.keywords ?? defaultKeywordsFor(`/products/${slug}`),
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const product = catalog.products.find((item) => item.slug === slug);
  const seo = productMetadata[slug];

  if (slug === "packaging-solutions") {
    return (
      <>
        <SeoPageScripts
          route="/products/packaging-solutions"
          title={seo?.title ?? `Packaging Solutions | Prem Industries`}
          description={seo?.description ?? product?.short ?? ""}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: "Packaging Solutions", href: "/products/packaging-solutions" },
          ]}
          image="/img/service/single/9.jpg"
        />
        <p className="product-seo-intro">As a packaging manufacturer India trust, Prem Industries provides packaging manufacturer solutions including corrugated boxes India products, flexible packaging India options, rigid boxes India designs, packaging tape manufacturer supplies, label manufacturer in India capabilities, retort pouch manufacturer products, food packaging manufacturer India offerings, luxury packaging manufacturer finishes, commercial printing solutions services, electronics packaging manufacture capabilities, FMCG packaging manufacturer expertise, healthcare packaging manufacturer compliance, and ecommerce packaging manufacturer support across Delhi NCR and North India.</p>
        <PackagingSolutionsPage />
      </>
    );
  }
  if (!product) return null;
  const slugKeywords: Record<string, string> = {
    "corrugated-boxes": "As a corrugated box manufacturer, Prem Industries delivers custom corrugated boxes and printed corrugated boxes across 3/5/7 ply configurations. Our corrugated packing service includes Corrugated Containers manufacturers-grade output with Eco-friendly Corrugated Containers options for sustainable packaging needs.",
    "offset-printed-cartons-folding-cartons": "Prem Industries is an offset printed carton manufacturer and folding cartons manufacturer in India, producing printed cartons and custom folding cartons for FMCG, retail, food, and industrial applications.",
    "flexible-laminates-pouches": "As a flexible packaging manufacturer in India, we produce printed flexible packaging including stand-up pouches, flat pouches, and custom-shaped bags with advanced barrier properties.",
    "retort-packaging": "Prem Industries is a retort pouch manufacturer offering flexible retort packaging that withstands temperatures up to 121°C for ready-to-eat meals, soups, and sauces.",
    "rigid-boxes": "We are a rigid box manufacturer in India specializing in luxury rigid packaging with specialty papers, embossing, foil stamping, and magnetic closures for premium unboxing experiences.",
    "paper-mailer-bags": "As a paper mailer bag manufacturer, we produce eco friendly shipping bags, printed paper carry bags, and shopping carry bags for ecommerce packaging manufacturer needs across India.",
    "2-ply-corrugated-mailer-bags": "Our 2 ply corrugated mailer bags are 100% recyclable ecommerce corrugated mailers designed as a sustainable alternative to polythene mailing bags.",
    "packpro-tapes": "Prem Industries is a packaging tape manufacturer offering paper packaging tape, PackPro Carry Handle Tape, carry handle tape manufacturer solutions, peel and seal bags manufacturer products, void tape manufacturer options, and tamper evident tape manufacturer-grade security seals.",
    "rollabel-labels": "As a label manufacturer in India, we supply chromo label manufacturer products, direct thermal labels, Labels with Multi-ups, and multi up label manufacturer capabilities for diverse labeling applications.",
  };
  const introText = slugKeywords[slug];
  return (
    <>
      <SeoPageScripts
        route={`/products/${slug}`}
        title={seo?.title ?? `${product.name} | Prem Industries`}
        description={seo?.description ?? product.short}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name, href: `/products/${slug}` },
        ]}
        image={product.image}
        product={{
          name: product.name,
          description: product.short ?? seo?.description ?? "",
          image: product.image,
        }}
      />
      {introText && <p className="product-seo-intro">{introText}</p>}
      <ProductDetailPage slug={slug} />
    </>
  );
}
