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
  title: "Flexible Laminates & Pouches | Prem Industries",
  description: "Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.",
  keywords: [
  "flexible packaging manufacturer in India",
  "printed flexible packaging",
  "flexible laminates India",
  "pouches manufacturer India",
  "Prem Industries flexible packaging"
],
  alternates: { canonical: "/products/flexible-laminates-pouches" },
};

export default function FlexibleLaminatesPouchesPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/flexible-laminates-pouches"
        title="Flexible Laminates & Pouches | Prem Industries"
        description="Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Flexible Laminates & Pouches", href: "/products/flexible-laminates-pouches" },
        ]}
        image="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
        product={{
          name: "Flexible Laminates & Pouches",
          description: "Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.",
          image: "/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
              alt="Flexible Laminates & Pouches"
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
                    Flexible Laminates &amp; Pouches
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Prempackaging</span>
              <h1 className="pm-product-hero-title">Flexible Laminates &amp; Pouches</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">Flexible packaging means a reliable choice for your brand or goods.</p>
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
                    <span className="ind-eyebrow">PremPackaging</span>
                    <h2>Flexible Laminates &amp; Pouches</h2>
                    <p>Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Flexible Laminates & Pouches formats"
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
                <h3>Pre-made bags</h3>
                <p>PremPackaging capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="trays" />
                </div>
                <h3>Stand-up pouches</h3>
                <p>PremPackaging capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="pallets" />
                </div>
                <h3>High performance courier bags</h3>
                <p>PremPackaging capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="displays" />
                </div>
                <h3>Extrusion lamination, printing, slitting and converting</h3>
                <p>PremPackaging capability tailored for industrial specifications and consistent batch delivery.</p>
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
                <h2>Built for Industrial Flexible Laminates &amp; Pouches</h2>
                <p>Our unique flexible laminates and pouches are produced just by us.</p>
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
                <strong>UNIT 3</strong>
                <span>PACKAGING</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                PREM INDUSTRIES · PACKAGING DIVISION
              </div>
            </div>

            <div className="ind-rating-right ind-rating-right--cover">
              <Image
                src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
                alt="Flexible Laminates & Pouches"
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
                <p>Flexible packaging means a reliable choice for your brand or goods. With custom flexible laminates and pouches, your company can go from average to spectacular. Our assortment of cutting-edge flexible laminates and pouches is composed of high-quality material, is thin, and lets you choose the best option to seal and safeguard your items.</p>
                <p>Our unique flexible laminates and pouches are produced just by us.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Custom barrier properties available</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Wide range of sizes and styles</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Eco-friendly and recyclable materials</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    03
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Advanced multi-layer barrier protection</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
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
                  <h2>Flexible Laminates &amp; Pouches</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss flexible laminates &amp; pouches specifications, volumes and delivery schedules with our team.</p>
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
                      src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
                      alt="Flexible Laminates & Pouches"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Flexible Laminates &amp; Pouches — PremPackaging</h3>
                    <p>Flexible Laminates &amp; Pouches</p>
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
                    src="/unit/Unit3.webp"
                    alt="Automated Packaging & Converting Infrastructure"
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>Automated Packaging &amp; Converting Infrastructure</h3>
                  <p>Automated Packaging &amp; Converting Infrastructure</p>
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
                  <h2>More in Prempackaging</h2>
                  <Link href="/products">See All Products</Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Corrugated Packaging Showcase in a Warehouse.webp"
                    alt="Corrugated Boxes"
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
                  <h3>Corrugated Boxes</h3>
                  <Link className="ind-dark-btn" href="/products/corrugated-boxes">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Colorful Packaging Showcase in Print Factory.webp"
                    alt="Offset Printed Cartons/Folding Cartons"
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
                  <h3>Offset Printed Cartons/Folding Cartons</h3>
                  <Link className="ind-dark-btn" href="/products/offset-printed-cartons-folding-cartons">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Retort Food Pouches in a Modern Factory.webp"
                    alt="Retort Packaging"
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
                  <h3>Retort Packaging</h3>
                  <Link className="ind-dark-btn" href="/products/retort-packaging">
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



