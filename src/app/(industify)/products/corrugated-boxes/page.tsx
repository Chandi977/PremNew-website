import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import { ArrowRightIcon, FormatIcon } from "@/components/features/ProductGuideIcons";
import { ProductMotionObserver } from "@/components/features/ProductMotionObserver";
import "@/styles/components/product-detail.css";
import "@/styles/components/product-guide.css";

export const metadata: Metadata = {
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
  "packaging manufacturer India"
],
  alternates: { canonical: "/products/corrugated-boxes" },
};

export default function CorrugatedBoxesPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/corrugated-boxes"
        title="Corrugated Boxes | Prem Industries"
        description="We box the best so it unboxes the best. What makes a corrugated packaging the best? We believe its high grade material technology, quality, research and machinery. We are delivering packages of excellence in the form of 3/5/7 Ply Corrugated Box, Fruit Trays, Bins, Corrugated Pallets, Pizza Boxes/E Fluted Cartons, PDQ/Displays and more. The use of advanced machinery and well curated processes make our packaging stand out."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Corrugated Boxes", href: "/products/corrugated-boxes" },
        ]}
        image="/Products/Navbar/Corrugated Packaging Showcase in a Warehouse.webp"
        product={{
          name: "Corrugated Boxes",
          description: "We box the best so it unboxes the best. What makes a corrugated packaging the best? We believe its high grade material technology, quality, research and machinery. We are delivering packages of excellence in the form of 3/5/7 Ply Corrugated Box, Fruit Trays, Bins, Corrugated Pallets, Pizza Boxes/E Fluted Cartons, PDQ/Displays and more. The use of advanced machinery and well curated processes make our packaging stand out.",
          image: "/Products/Navbar/Corrugated Packaging Showcase in a Warehouse.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Corrugated Packaging Showcase in a Warehouse.webp"
              alt="Corrugated Boxes"
              fill
              priority
              sizes="(max-width: 640px) 1300px, 100vw"
              className="pm-product-hero-img pm-product-hero-img--photo"
            />
          </div>

          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <Link href="/products">Products</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <Link href="/products">Prempackaging</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <span className="pm-product-breadcrumbs-current" aria-current="page">
                    Corrugated Boxes
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Prempackaging</span>
              <h1 className="pm-product-hero-title">Corrugated Boxes</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">We box the best so it unboxes the best.</p>
            </div>
          </div>
        </header>

        <ProductMotionObserver />

        <article className="corrugated-guide">
          <section className="ind-introduce-section" id="overview">
            <div className="ind-shell">
              <AboutSectionReveal>
                <div className="ind-introduce-box">
                  <div className="ind-introduce-left">
                    <span className="ind-eyebrow">PremPackaging · Unit 3</span>
                    <h2>Engineered Corrugated Packaging</h2>
                    <p>Prem Industries manufactures 3-, 5- and 7-ply corrugated boxes, trays, pallets and retail displays built for automated packing lines, warehousing and transit protection.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Corrugated Boxes formats"
                    >
                      <ArrowRightIcon />
                    </a>
                  </div>
                  <div className="ind-introduce-right">
                    <div className="ind-badge-frame">
                      <span className="ind-badge-title">Prem Industries Corrugation</span>
                      <div className="ind-badge-stat">
                        <strong>1977</strong>
                        <span>Manufacturing Since</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AboutSectionReveal>
            </div>
          </section>

          <section className="ind-services-section" id="formats">
            <div className="ind-shell">
              <AboutSectionReveal>
                <ul className="ind-services-grid">
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="boxes" />
                </div>
                <h3>3, 5 &amp; 7 Ply Boxes</h3>
                <p>Single-, double- and triple-wall cartons matched to load weight and stacking.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="trays" />
                </div>
                <h3>Fruit Trays &amp; Bins</h3>
                <p>Ventilated open produce formats engineered for cold-chain handling.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="pallets" />
                </div>
                <h3>Corrugated Pallets</h3>
                <p>Lightweight, recyclable paper-based load platforms for clean transit.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="displays" />
                </div>
                <h3>E-Flute &amp; PDQ Displays</h3>
                <p>Fine-flute printed cartons, pizza boxes and shelf-ready retail trays.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
                </ul>
              </AboutSectionReveal>
            </div>
          </section>

          <section className="ind-rating-section" id="ply-specs">
            <div className="ind-rating-left">
              <div className="ind-rating-left-inner">
                <h2>Board Strength Matched to Every Route</h2>
                <p>From compact E-flute retail cartons to heavy-duty 7-ply industrial shippers, every board grade is configured around product weight, flute profile, print finish and pallet stacking.</p>
                <a className="ind-video-link" href="#manufacturing">
                  <span className="ind-video-circle" aria-hidden="true">
                    <ArrowRightIcon />
                  </span>
                  <span>Explore Unit 3 Capabilities</span>
                </a>
              </div>
            </div>

            <div className="ind-rating-strip" aria-hidden="true">
              <div className="ind-strip-ribbon">
                <span className="ind-strip-stars">★ ★ ★</span>
                <strong>3/5/7</strong>
                <span>Ply Grades</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                UNIT 3 · GREATER NOIDA · AUTOMATED LINE
              </div>
            </div>

            <div className="ind-rating-right">
              <Image
                src="/Products/PremPackagingProducts/CORRUGATED BOXES.webp"
                alt="Open and closed corrugated shipping boxes"
                fill
                sizes="(max-width: 980px) 100vw, 48vw"
              />
            </div>
          </section>

          <section className="ind-principles-section" id="manufacturing">
            <AboutSectionReveal>
              <div className="ind-shell ind-principles-grid">
                <div className="ind-principles-copy">
                  <h2>Manufacturing &amp; Customization</h2>
                <p>Unit 3 in Greater Noida combines automated high-speed board production with precision converting, 2-colour flexo and offset litho-laminated printing.</p>
                <p>Our packaging engineers support 3D rendering, digital corrugated prototyping and in-house lab testing before repeat production.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Automated Board Line</h3>
                  <p>Ming Wei computerized 5-ply line with 1.8 m working width and up to 225 m/min speed.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>A, B, C &amp; E Fluting</h3>
                  <p>Tungsten carbide fluting rolls paired with rotary slitter scorer, stacker and glue kitchen.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Print &amp; Prototyping</h3>
                  <p>2-colour flexo, litho-lamination, 3D rendering and digital sample-making capabilities.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    03
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Quality &amp; Solar Unit 3</h3>
                  <p>In-house material testing, recyclable fibre options and 0.5 MW rooftop solar power.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    04
                  </span>
                </div>
                </div>
              </div>
            </AboutSectionReveal>
          </section>

          <section className="ind-sticky-section" id="applications">
            <div className="ind-sticky-grid">
              <aside className="ind-sticky-left">
                <div className="ind-sticky-intro">
                  <h2>Unit 3 &amp; Ply Specifications</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Verified Greater Noida corrugated infrastructure, converting line and 3-, 5- and 7-ply board comparison.</p>
                  <div className="ind-sticky-actions">
                    <Link className="ind-sticky-cta" href="/contact">
                      Contact Our Team
                    </Link>
                <a
                  className="ind-sticky-secondary"
                  href="https://prempackaging.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore PremPackaging ↗
                </a>
                  </div>
                </div>
              </aside>

              <div className="ind-sticky-right">
                <article className="ind-showcase-row">
                  <div className="ind-showcase-media">
                    <Image
                      src="/unit/Unit3.webp"
                      alt="Aerial view of Prem Industries Unit 3 in Greater Noida"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Unit 3 Corrugated Manufacturing Facility — Greater Noida</h3>
                    <p>Aerial view of Prem Industries Unit 3 in Greater Noida</p>
                    <span className="ind-showcase-divider" aria-hidden="true" />
                    <Link className="ind-showcase-link" href="/infrastructure">
                      <span>View Infrastructure</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              <article className="ind-showcase-row">
                <div className="ind-showcase-media">
                  <Image
                    src="/clients/PackagingSector.webp"
                    alt="Corrugated material moving through packaging machinery"
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>Automated Board Converting &amp; Packaging Line</h3>
                  <p>Corrugated material moving through packaging machinery</p>
                  <span className="ind-showcase-divider" aria-hidden="true" />
                  <Link className="ind-showcase-link" href="/quality">
                    <span>Quality &amp; Testing</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
              <article className="ind-showcase-card">
                <div className="ind-ply-panel">
                  <div
                    className="ind-ply-diagram"
                    role="img"
                    aria-label="Diagram comparing 3-ply, 5-ply and 7-ply corrugated board"
                  >
                    <div className="ind-ply-row">
                      <div className="ind-ply-name">
                        <strong>3 Ply</strong>
                        <span>Single wall</span>
                      </div>
                      <div className="ind-board ind-board--3" aria-hidden="true">
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                      </div>
                    </div>
                    <div className="ind-ply-row">
                      <div className="ind-ply-name">
                        <strong>5 Ply</strong>
                        <span>Double wall</span>
                      </div>
                      <div className="ind-board ind-board--5" aria-hidden="true">
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                      </div>
                    </div>
                    <div className="ind-ply-row">
                      <div className="ind-ply-name">
                        <strong>7 Ply</strong>
                        <span>Triple wall</span>
                      </div>
                      <div className="ind-board ind-board--7" aria-hidden="true">
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                        <span className="ind-flute" />
                        <span className="ind-liner" />
                      </div>
                    </div>
                  </div>

                  <div className="ind-table-wrap" tabIndex={0} aria-label="Ply comparison table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Ply</th>
                          <th scope="col">Structure</th>
                          <th scope="col">Typical use</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">3 Ply</th>
                          <td>2 liners · 1 flute</td>
                          <td>Light-duty cartons &amp; retail packs</td>
                        </tr>
                        <tr>
                          <th scope="row">5 Ply</th>
                          <td>3 liners · 2 flutes</td>
                          <td>Transit cartons &amp; stacked pallet loads</td>
                        </tr>
                        <tr>
                          <th scope="row">7 Ply</th>
                          <td>4 liners · 3 flutes</td>
                          <td>Heavy industrial &amp; export packaging</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="ind-showcase-foot">
                  <h3>3, 5 &amp; 7 Ply Board Comparison</h3>
                  <Link className="ind-more-link" href="/contact">
                    <span>Request Specification</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
              </div>
            </div>
          </section>

          <section className="ind-related-section" id="related">
            <div className="ind-related-overlay" aria-hidden="true" />
            <div className="ind-shell">
              <AboutSectionReveal>
                <div className="ind-main-title">
                  <h2>More in Prempackaging</h2>
                  <Link href="/products">See All Products</Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Colorful Packaging Showcase in Print Factory.webp"
                    alt="Offset printed folding cartons in production"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>01</strong>
                    <span>PACK</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">PremPackaging</span>
                  <h3>Offset Printed Cartons / Folding Cartons</h3>
                  <Link className="ind-dark-btn" href="/products/offset-printed-cartons-folding-cartons">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
                    alt="Flexible laminates and pouches packaging showcase"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>02</strong>
                    <span>PACK</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">PremPackaging</span>
                  <h3>Flexible Laminates &amp; Pouches</h3>
                  <Link className="ind-dark-btn" href="/products/flexible-laminates-pouches">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Luxury Gift Box Collection.webp"
                    alt="Luxury rigid gift box collection"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>03</strong>
                    <span>PACK</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">PremPackaging</span>
                  <h3>Luxury Rigid Boxes</h3>
                  <Link className="ind-dark-btn" href="/products/rigid-boxes">
                    View Product
                  </Link>
                </div>
              </article>
                </div>
              </AboutSectionReveal>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}



