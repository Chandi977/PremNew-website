"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";

import "@/styles/components/products-page.css";

function ProductGridItem({
  delay,
  reduced,
  children,
}: {
  delay: number;
  reduced: boolean | null;
  children: ReactNode;
}) {
  if (reduced) {
    return <li className="products-grid-item">{children}</li>;
  }

  return (
    <motion.li
      className="products-grid-item"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.li>
  );
}

export default function ProductsPage() {
  const reduced = useReducedMotion();

  return (
    <div className="industify-next-body products-page">
      <header className="products-hero">
        <Image
          src="/Products/One Stop Packaging Showcase copy.webp"
          alt="Prem Industries packaging facility"
          fill
          priority
          sizes="100vw"
          className="products-hero-image"
        />
        <div className="products-hero-scrim" aria-hidden="true" />
        <div className="products-hero-accent" aria-hidden="true" />
        <div className="products-hero-inner">
          <nav aria-label="Breadcrumb" className="products-breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <span className="products-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li>
                <span aria-current="page">Products</span>
              </li>
            </ol>
          </nav>
          <h1 className="products-hero-title">Products</h1>
          <p className="products-hero-lede">
            Prem Industries manufactures packaging, sheet metal components,
            plastic injection moulding products and processed steel across
            vertically integrated facilities in North India. Explore our
            product groups below; each links to a detailed product page with
            photography, specifications and enquiry options.
          </p>
        </div>
      </header>

      <main className="products-main">
        <section
          className="products-category-section"
          id="products-premindustries"
        >
          <div className="products-shell">
            <AboutSectionReveal>
              <div className="products-category-head">
                <h2 className="products-category-title">Prem Industries</h2>
                <p className="products-category-description">
                  Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels &amp; Tapes - Steel - Metal Components
                </p>
              </div>
            </AboutSectionReveal>
            <ul className="products-grid">
              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/packaging-solutions"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Premium Packaging Solutions Display copy.webp"
                      alt="Packaging Solutions"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Packaging Solutions</h3>
                    <p className="products-tile-short">
                      Prem Industries provides world-class packaging solutions such as corrugated boxes, luxury boxes, flexible laminates, mono cartons, e-commerce packaging, and outer cartons. Our mission is to provide a company with tailor-made solutions as well as the flexibility to fill orders of all sizes and to consistently provide a superior product to our customers.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/sheet-metal-fabrication"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Galvanized Sheet Metal Components Showcase copy.webp"
                      alt="Sheet Metal Components"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Sheet Metal Components</h3>
                    <p className="products-tile-short">
                      Our sheet metal component capability includes alloyed steel single and double crank shaft with reverse operation and pneumatic presses, 45 MT to 315 MT machines, servo de-coiler units, powder coating and a complete tool room facility.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/injection-moulding-systems"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Prem_Plastic_Products_378x283.webp"
                      alt="Plastic Injection Moulding"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Plastic Injection Moulding</h3>
                    <p className="products-tile-short">
                      Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/chimney-odm"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/odm.webp"
                      alt="Now Entering Chimney and ODM Segment"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Now Entering Chimney and ODM Segment</h3>
                    <p className="products-tile-short">
                      Innovation-led chimney solutions built for modern kitchens.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>
            </ul>
          </div>
        </section>

        <section
          className="products-category-section"
          id="products-prempackaging"
        >
          <div className="products-shell">
            <AboutSectionReveal>
              <div className="products-category-head">
                <h2 className="products-category-title">Prempackaging</h2>
                <p className="products-category-description">
                  Prem Industries provides world-class packaging solutions such as corrugated boxes, luxury boxes, flexible laminates, mono cartons, e-commerce packaging, and outer cartons.
                </p>
              </div>
            </AboutSectionReveal>
            <ul className="products-grid">
              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/corrugated-boxes"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Corrugated Packaging Showcase in a Warehouse.webp"
                      alt="Corrugated Boxes"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Corrugated Boxes</h3>
                    <p className="products-tile-short">
                      We box the best so it unboxes the best. What makes a corrugated packaging the best? We believe its high grade material technology, quality, research and machinery. We are delivering packages of excellence in the form of 3/5/7 Ply Corrugated Box, Fruit Trays, Bins, Corrugated Pallets, Pizza Boxes/E Fluted Cartons, PDQ/Displays and more. The use of advanced machinery and well curated processes make our packaging stand out.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/offset-printed-cartons-folding-cartons"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Colorful Packaging Showcase in Print Factory.webp"
                      alt="Offset Printed Cartons/Folding Cartons"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Offset Printed Cartons/Folding Cartons</h3>
                    <p className="products-tile-short">
                      We have the greatest workforce and equipment to create specialised folding cartons for a variety of product categories and marketplaces. We provide customised folding cartons with top-notch printing options.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/flexible-laminates-pouches"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
                      alt="Flexible Laminates & Pouches"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Flexible Laminates &amp; Pouches</h3>
                    <p className="products-tile-short">
                      Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/retort-packaging"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Retort Food Pouches in a Modern Factory.webp"
                      alt="Retort Packaging"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Retort Packaging</h3>
                    <p className="products-tile-short">
                      Retort packaging is making life easier! Our pouches are heat-resistant laminated plastic, semi-rigid, flexible packages that are well-designed, resource-efficient and space-efficient. They are best suitable for keeping products like soups, pasta, rice, sauces, and cook-in-a-bag meals sealed and sterilized in these pouches with a maximum temperature of 121°C.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/rigid-boxes"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Luxury Gift Box Collection.webp"
                      alt="Luxury Rigid Boxes"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Luxury Rigid Boxes</h3>
                    <p className="products-tile-short">
                      We are engaged in manufacturing and supplying stiff firm Luxury Rigid Boxes for decades. Carrying huge volumes of industrial expertise is desired nowadays and reflects in our boxes&apos; eternal sheen and class attached to them.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/paper-mailer-bags"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Kraft Mailers in a Modern Factory.webp"
                      alt="Paper Mailer Bags"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Paper Mailer Bags</h3>
                    <p className="products-tile-short">
                      Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel &amp; freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client&apos;s documents and consignments.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/2-ply-corrugated-mailer-bags"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Kraft and White Mailer Display.webp"
                      alt="2 Ply Corrugated Mailer Bags"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">2 Ply Corrugated Mailer Bags</h3>
                    <p className="products-tile-short">
                      We deliver high-quality corrugated mailer bags that are innovative, 100% recyclable, and a great alternative to polythene mailing bags. They are manufactured with advanced machinery and material technology.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/packpro-tapes"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Colorful Tape Roll Display in Factory.webp"
                      alt="BOPP and Paper Tapes"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">BOPP and Paper Tapes</h3>
                    <p className="products-tile-short">
                      We present BOPP &amp; paper tapes with high holding power and reliable case-sealing capabilities. Our tapes adhere well to fiberboard, paper, film, and a variety of other substrates by reflecting excellent grip.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/rollabel-labels"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Industrial Label Stock Showcase.webp"
                      alt="Label Stock"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Label Stock</h3>
                    <p className="products-tile-short">
                      Prem has always believed in bringing better ideas to the surface through technology. Introducing our new label stock line. Our label stock is an amalgamation of laminate &amp; paper.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>
            </ul>
          </div>
        </section>

        <section
          className="products-category-section"
          id="products-injectionmoulding"
        >
          <div className="products-shell">
            <AboutSectionReveal>
              <div className="products-category-head">
                <h2 className="products-category-title">Injection Moulding Products</h2>
                <p className="products-category-description">
                  AC components, cooler parts, appliance housings, pallets, crates, modular part bins, tote bins, precision spools, and custom moulded components.
                </p>
              </div>
            </AboutSectionReveal>
            <ul className="products-grid">
              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/consumer-durables-components"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/whatsnew/coolers/cooler2.webp"
                      alt="Consumer Durables"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Consumer Durables</h3>
                    <p className="products-tile-short">
                      AC components, cooler parts, appliance housings, and repeat-use home appliance parts.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/ecommerce-logistics-components"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/home/hero-packaging.webp"
                      alt="E-commerce & Logistics Solutions"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">E-commerce &amp; Logistics Solutions</h3>
                    <p className="products-tile-short">
                      Durable pallets, storage bins, and totes designed for heavy-duty operations.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/custom-moulded-components"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp"
                      alt="Custom Components"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Custom Components</h3>
                    <p className="products-tile-short">
                      Tailored moulding solutions engineered to meet product-specific industry requirements.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/cooler-components"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Industrial Plastic Components Showcase.webp"
                      alt="Cooler Components"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Cooler Components</h3>
                    <p className="products-tile-short">
                      We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/industrial-plastic-pallets"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Industrial Plastic Pallet Showcase.webp"
                      alt="Industrial Plastic Pallets"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Industrial Plastic Pallets</h3>
                    <p className="products-tile-short">
                      Heavy-duty, hygienic, and rackable injection-moulded plastic pallets engineered for automated warehousing, export shipping, and high-load material handling.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/industrial-plastic-crates"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Industrial Crate Display in Factory.webp"
                      alt="Industrial Plastic Crates"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Industrial Plastic Crates</h3>
                    <p className="products-tile-short">
                      Durable stackable, perforated, solid-wall, and collapsible industrial plastic crates for automotive, electronics, FMCG, and cold-chain logistics.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/modular-part-bins"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Colorful Modular Storage Bin Display.webp"
                      alt="Modular Part Bins"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Modular Part Bins</h3>
                    <p className="products-tile-short">
                      Open-front stackable and louvre-mounted modular part bins engineered for organized small-parts storage, assembly lines, and MRO inventory.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/attached-lid-tote-bins"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Industrial Plastic Tote Display.webp"
                      alt="Attached-Lid Tote Bins"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Attached-Lid Tote Bins</h3>
                    <p className="products-tile-short">
                      Hinged, tamper-evident attached-lid distribution tote bins engineered for secure order picking, closed-loop transit, and e-commerce fulfillment.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.14} reduced={reduced}>
                <Link
                  href="/products/precision-plastic-spools"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Colorful Plastic Spool Showcase.webp"
                      alt="Precision Plastic Spools"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Precision Plastic Spools</h3>
                    <p className="products-tile-short">
                      High-balance engineering plastic spools, bobbins, and reels for wire, cable, welding wire, optical fibre, and technical filament winding.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>
            </ul>
          </div>
        </section>

        <section
          className="products-category-section"
          id="products-sheetmetal"
        >
          <div className="products-shell">
            <AboutSectionReveal>
              <div className="products-category-head">
                <h2 className="products-category-title">Sheet Metal &amp; Steel Products</h2>
                <p className="products-category-description">
                  Precision sheet metal fabrication, colour-coated steel (PPGI / PPGL), Galvalume, stainless steel, structural steel, plates, bars, and hollow sections.
                </p>
              </div>
            </AboutSectionReveal>
            <ul className="products-grid">
              <ProductGridItem delay={0} reduced={reduced}>
                <Link
                  href="/products/colour-coated-steel-ppgi-ppgl"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Color-Coated Steel in Modern Factory.webp"
                      alt="Colour-Coated Steel (PPGI / PPGL)"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Colour-Coated Steel (PPGI / PPGL)</h3>
                    <p className="products-tile-short">
                      Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets for roofing, cladding, appliances, and industrial enclosures.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>

              <ProductGridItem delay={0.07} reduced={reduced}>
                <Link
                  href="/products/galvalume-stainless-steel"
                  className="products-tile"
                >
                  <div className="products-tile-media">
                    <Image
                      src="/Products/Navbar/Galvanized and Polished Metal Showcase.webp"
                      alt="Galvalume & Stainless Steel"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                      className="products-tile-img"
                    />
                  </div>
                  <div className="products-tile-body">
                    <h3 className="products-tile-title">Galvalume &amp; Stainless Steel</h3>
                    <p className="products-tile-short">
                      Aluminium-zinc alloy coated Galvalume coils and sheets alongside industrial stainless steel flat and long products for high-corrosion environments.
                    </p>
                  </div>
                </Link>
              </ProductGridItem>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

