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
  title: "Industrial Plastic Pallets | Prem Industries",
  description: "Heavy-duty, hygienic, rackable, and nestable injection-moulded plastic pallets manufactured by Prem Industries for automated warehousing and export logistics.",
  keywords: [
  "industrial plastic pallets India",
  "plastic pallets manufacturer India",
  "warehouse pallets India",
  "Prem Industries plastic pallets"
],
  alternates: { canonical: "/products/industrial-plastic-pallets" },
};

export default function IndustrialPlasticPalletsPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/industrial-plastic-pallets"
        title="Industrial Plastic Pallets | Prem Industries"
        description="Heavy-duty, hygienic, rackable, and nestable injection-moulded plastic pallets manufactured by Prem Industries for automated warehousing and export logistics."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Industrial Plastic Pallets", href: "/products/industrial-plastic-pallets" },
        ]}
        image="/Products/Navbar/Industrial Plastic Pallet Showcase.webp"
        product={{
          name: "Industrial Plastic Pallets",
          description: "Heavy-duty, hygienic, and rackable injection-moulded plastic pallets engineered for automated warehousing, export shipping, and high-load material handling.",
          image: "/Products/Navbar/Industrial Plastic Pallet Showcase.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Industrial Plastic Pallet Showcase.webp"
              alt="Industrial Plastic Pallets"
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
                  <Link href="/products">Injection Moulding Products</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <span className="pm-product-breadcrumbs-current" aria-current="page">
                    Industrial Plastic Pallets
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Injection Moulding Products</span>
              <h1 className="pm-product-hero-title">Industrial Plastic Pallets</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">Heavy-duty, hygienic, and rackable injection-moulded plastic pallets engineered for automated warehousing, export shipping, and high-load material handling.</p>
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
                    <span className="ind-eyebrow">Injection Moulding</span>
                    <h2>Industrial Plastic Pallets</h2>
                    <p>Prem Industries manufactures high-strength injection-moulded industrial plastic pallets built for repeatable dimensional accuracy, impact resistance, and long service life across demanding supply chains.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Industrial Plastic Pallets formats"
                    >
                      <ArrowRightIcon />
                    </a>
                  </div>
                  <div className="ind-introduce-right">
                    <div className="ind-badge-frame">
                      <span className="ind-badge-title">Prem Industries India Limited</span>
                      <div className="ind-badge-stat">
                        <strong>1977</strong>
                        <span>Established</span>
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
                <h3>Heavy-duty rackable, stackable, and nestable pallet designs</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="trays" />
                </div>
                <h3>Closed-deck hygienic variants for pharmaceutical and food-grade facilities</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="pallets" />
                </div>
                <h3>4-way forklift and hand-pallet truck entry compatibility</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="displays" />
                </div>
                <h3>Lightweight export pallets compliant with ISPM-15 exemption requirements</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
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
                <h2>Built for Industrial Industrial Plastic Pallets</h2>
                <p>Available in rackable, nestable, heavy-duty export, and closed-deck hygienic configurations, our pallets support 4-way forklift and pallet-jack entry while eliminating moisture absorption, splinters, and nail hazards.</p>
                <a className="ind-video-link" href="#manufacturing">
                  <span className="ind-video-circle" aria-hidden="true">
                    <ArrowRightIcon />
                  </span>
                  <span>Explore Specifications</span>
                </a>
              </div>
            </div>

            <div className="ind-rating-strip" aria-hidden="true">
              <div className="ind-strip-ribbon">
                <span className="ind-strip-stars">★ ★ ★</span>
                <strong>3000T</strong>
                <span>MAX CLAMP</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                PREM INDUSTRIES · INJECTION MOULDING
              </div>
            </div>

            <div className="ind-rating-right ind-rating-right--cover">
              <Image
                src="/Products/Navbar/Industrial Plastic Pallet Showcase.webp"
                alt="Industrial Plastic Pallets"
                fill
                sizes="(max-width: 980px) 100vw, 48vw"
              />
            </div>
          </section>

          <section className="ind-principles-section" id="manufacturing">
            <AboutSectionReveal>
              <div className="ind-shell ind-principles-grid">
                <div className="ind-principles-copy">
                  <h2>Key Capabilities &amp; Highlights</h2>
                <p>Prem Industries manufactures high-strength injection-moulded industrial plastic pallets built for repeatable dimensional accuracy, impact resistance, and long service life across demanding supply chains.</p>
                <p>Available in rackable, nestable, heavy-duty export, and closed-deck hygienic configurations, our pallets support 4-way forklift and pallet-jack entry while eliminating moisture absorption, splinters, and nail hazards.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Anti-slip deck profiles and optional steel reinforcement channels</h3>
                  <p>Supported within Prem Industries' injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>High resistance to moisture, chemicals, and repeated wash-down cycles</h3>
                  <p>Supported within Prem Industries' injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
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
                  <h2>Industrial Plastic Pallets</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss industrial plastic pallets specifications, volumes and delivery schedules with our team.</p>
                  <div className="ind-sticky-actions">
                    <Link className="ind-sticky-cta" href="/contact">
                      Contact Our Team
                    </Link>
                <a
                  className="ind-sticky-secondary"
                  href="/products"
                  target="_blank"
                  rel="noreferrer"
                >
                  View All Products ↗
                </a>
                  </div>
                </div>
              </aside>

              <div className="ind-sticky-right">
                <article className="ind-showcase-row">
                  <div className="ind-showcase-media">
                    <Image
                      src="/Products/Navbar/Industrial Plastic Pallet Showcase.webp"
                      alt="Industrial Plastic Pallets"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Industrial Plastic Pallets — Injection Moulding</h3>
                    <p>Industrial Plastic Pallets</p>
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
                    src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp"
                    alt="High-Tonnage Injection Moulding Operations (160T–3,000T)"
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>High-Tonnage Injection Moulding Operations (160T–3,000T)</h3>
                  <p>High-Tonnage Injection Moulding Operations (160T–3,000T)</p>
                  <span className="ind-showcase-divider" aria-hidden="true" />
                  <Link className="ind-showcase-link" href="/quality">
                    <span>Quality &amp; Testing</span>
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
                  <h2>More in Injection Moulding Products</h2>
                  <Link href="/products">See All Products</Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/whatsnew/coolers/cooler2.webp"
                    alt="Consumer Durables"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>01</strong>
                    <span>MOULD</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Injection Moulding</span>
                  <h3>Consumer Durables</h3>
                  <Link className="ind-dark-btn" href="/products/consumer-durables-components">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/home/hero-packaging.webp"
                    alt="E-commerce & Logistics Solutions"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>02</strong>
                    <span>MOULD</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Injection Moulding</span>
                  <h3>E-commerce &amp; Logistics Solutions</h3>
                  <Link className="ind-dark-btn" href="/products/ecommerce-logistics-components">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp"
                    alt="Custom Components"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>03</strong>
                    <span>MOULD</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Injection Moulding</span>
                  <h3>Custom Components</h3>
                  <Link className="ind-dark-btn" href="/products/custom-moulded-components">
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



