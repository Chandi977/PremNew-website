import type { Metadata } from "next";

import { PackagingSolutionsPage } from "@/components/products/PackagingSolutionsPage";
import { ProductDetailPage } from "@/components/products/ProductDetailPage";
import catalog from "@/lib/content/product-catalog.json";

type Props = { params: Promise<{ slug: string }> };

type ProductSeo = { title: string; description: string };

const productMetadata: Record<string, ProductSeo> = {
  "packaging-solutions": {
    title: "Packaging Manufacturer in India | Custom Packaging Solutions | Prem Industries",
    description: "Prem Industries India Limited provides packaging solutions for businesses that need dependable production, repeat ordering and a broad choice of formats from one manufacturing partner. The company's established packaging portfolio includes corrugated boxes, offset-printed and folding cartons, flexible packaging, rigid boxes, paper bags, labels, tapes and specialised packaging formats. Its packaging business serves commercial requirements across FMCG, retail, e-commerce, food, personal care, industrial and related applications.",
  },
  "sheet-metal-fabrication": {
    title: "Sheet Metal Components | Prem Industries",
    description: "Our sheet metal component capability includes alloyed steel single and double crank shaft with reverse operation and pneumatic presses, 45 MT to 315 MT machines, servo de-coiler units, powder coating and a complete tool room facility.",
  },
  "injection-moulding-systems": {
    title: "Plastic Injection Moulding | Prem Industries",
    description: "Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.",
  },
  "chimney-odm": {
    title: "Now Entering Chimney and ODM Segment | Prem Industries",
    description: "Innovation-led chimney solutions built for modern kitchens.",
  },
  "corrugated-boxes": {
    title: "Corrugated Boxes | Prem Industries",
    description: "We box the best so it unboxes the best. What makes a corrugated packaging the best? We believe its high grade material technology, quality, research and machinery. We are delivering packages of excellence in the form of 3/5/7 Ply Corrugated Box, Fruit Trays, Bins, Corrugated Pallets, Pizza Boxes/E Fluted Cartons, PDQ/Displays and more. The use of advanced machinery and well curated processes make our packaging stand out.",
  },
  "offset-printed-cartons-folding-cartons": {
    title: "Offset Printed Cartons/Folding Cartons | Prem Industries",
    description: "We have the greatest workforce and equipment to create specialised folding cartons for a variety of product categories and marketplaces. We provide customised folding cartons with top-notch printing options.",
  },
  "flexible-laminates-pouches": {
    title: "Flexible Laminates & Pouches | Prem Industries",
    description: "Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.",
  },
  "retort-packaging": {
    title: "Retort Packaging | Prem Industries",
    description: "Retort packaging is making life easier! Our pouches are heat-resistant laminated plastic, semi-rigid, flexible packages that are well-designed, resource-efficient and space-efficient. They are best suitable for keeping products like soups, pasta, rice, sauces, and cook-in-a-bag meals sealed and sterilized in these pouches with a maximum temperature of 121°C.",
  },
  "rigid-boxes": {
    title: "Luxury Rigid Boxes | Prem Industries",
    description: "We are engaged in manufacturing and supplying stiff firm Luxury Rigid Boxes for decades. Carrying huge volumes of industrial expertise is desired nowadays and reflects in our boxes' eternal sheen and class attached to them.",
  },
  "paper-mailer-bags": {
    title: "Paper Mailer Bags | Prem Industries",
    description: "Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel & freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments.",
  },
  "2-ply-corrugated-mailer-bags": {
    title: "2 Ply Corrugated Mailer Bags | Prem Industries",
    description: "We deliver high-quality corrugated mailer bags that are innovative, 100% recyclable, and a great alternative to polythene mailing bags. They are manufactured with advanced machinery and material technology.",
  },
  "packpro-tapes": {
    title: "BOPP and Paper Tapes | Prem Industries",
    description: "We present BOPP & paper tapes with high holding power and reliable case-sealing capabilities. Our tapes adhere well to fiberboard, paper, film, and a variety of other substrates by reflecting excellent grip.",
  },
  "rollabel-labels": {
    title: "Label Stock | Prem Industries",
    description: "Prem has always believed in bringing better ideas to the surface through technology. Introducing our new label stock line. Our label stock is an amalgamation of laminate & paper.",
  },
  "consumer-durables-components": {
    title: "Consumer Durables | Prem Industries",
    description: "AC components, cooler parts, appliance housings, and repeat-use home appliance parts.",
  },
  "ecommerce-logistics-components": {
    title: "E-commerce & Logistics Solutions | Prem Industries",
    description: "Durable pallets, storage bins, and totes designed for heavy-duty operations.",
  },
  "custom-moulded-components": {
    title: "Custom Components | Prem Industries",
    description: "Tailored moulding solutions engineered to meet product-specific industry requirements.",
  },
  "cooler-components": {
    title: "Cooler Components | Prem Industries",
    description: "We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.",
  },
  "industrial-plastic-pallets": {
    title: "Industrial Plastic Pallets | Prem Industries",
    description: "Heavy-duty, hygienic, rackable, and nestable injection-moulded plastic pallets manufactured by Prem Industries for automated warehousing and export logistics.",
  },
  "industrial-plastic-crates": {
    title: "Industrial Plastic Crates | Prem Industries",
    description: "Solid-wall, perforated, Euro-standard, and collapsible industrial plastic crates engineered by Prem Industries for automotive, retail, FMCG, and cold-chain handling.",
  },
  "modular-part-bins": {
    title: "Modular Part Bins | Prem Industries",
    description: "Open-front stackable and louvre-mounted modular plastic part bins by Prem Industries for assembly lines, spare parts storage, and MRO inventory.",
  },
  "attached-lid-tote-bins": {
    title: "Attached-Lid Tote Bins | Prem Industries",
    description: "Tamper-evident stack-and-nest attached-lid plastic tote bins manufactured by Prem Industries for e-commerce fulfillment, pharma, and retail distribution.",
  },
  "precision-plastic-spools": {
    title: "Precision Plastic Spools | Prem Industries",
    description: "High-concentricity injection-moulded plastic spools, bobbins, and reels by Prem Industries for wire, cable, welding wire, optical fibre, and textile winding.",
  },
  "colour-coated-steel-ppgi-ppgl": {
    title: "Colour-Coated Steel (PPGI / PPGL) | Prem Industries",
    description: "Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets supplied by Prem Industries for roofing, cladding, appliances, and enclosures.",
  },
  "galvalume-stainless-steel": {
    title: "Galvalume & Stainless Steel | Prem Industries",
    description: "Aluminium-zinc coated Galvalume and industrial stainless steel coils, sheets, and processed sections supplied by Prem Industries for corrosion-resistant fabrication.",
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
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  if (slug === "packaging-solutions") {
    return <PackagingSolutionsPage />;
  }
  return <ProductDetailPage slug={slug} />;
}
