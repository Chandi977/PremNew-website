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
  title: "Plastic Injection Moulding | Prem Industries",
  description: "Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.",
  keywords: [
  "injection moulding manufacturer India",
  "plastic injection moulding India",
  "OEM plastic components manufacturer",
  "Prem Industries injection moulding"
],
  alternates: { canonical: "/products/injection-moulding-systems" },
};

export default function InjectionMouldingSystemsPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/injection-moulding-systems"
        title="Plastic Injection Moulding | Prem Industries"
        description="Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Plastic Injection Moulding", href: "/products/injection-moulding-systems" },
        ]}
        image="/home/hero-packaging.webp"
        product={{
          name: "Plastic Injection Moulding",
          description: "Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.",
          image: "/home/hero-packaging.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/home/hero-packaging.webp"
              alt="Plastic Injection Moulding"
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
                  <Link href="/products">Prem Industries</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <span className="pm-product-breadcrumbs-current" aria-current="page">
                    Plastic Injection Moulding
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Prem Industries</span>
              <h1 className="pm-product-hero-title">Plastic Injection Moulding</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for...</p>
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
                    <span className="ind-eyebrow">Prem Industries</span>
                    <h2>Plastic Injection Moulding</h2>
                    <p>Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Plastic Injection Moulding formats"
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
                <h3>OEM plastic components</h3>
                <p>Prem Industries capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="trays" />
                </div>
                <h3>Consumer durables</h3>
                <p>Prem Industries capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="pallets" />
                </div>
                <h3>Industrial assemblies</h3>
                <p>Prem Industries capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="displays" />
                </div>
                <h3>160 to 3000 tons capacity</h3>
                <p>Prem Industries capability tailored for industrial specifications and consistent batch delivery.</p>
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
                <h2>Built for Industrial Plastic Injection Moulding</h2>
                <p>Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.</p>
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
                <strong>1977</strong>
                <span>ESTABLISHED</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                PREM INDUSTRIES INDIA LIMITED
              </div>
            </div>

            <div className="ind-rating-right ind-rating-right--cover">
              <Image
                src="/home/hero-packaging.webp"
                alt="Plastic Injection Moulding"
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
                <p>Prem Industries India Limited supports OEM plastic components, consumer durables, and industrial assemblies with injection moulding capacity from 160 to 3000 tons, backed by a production setup built for repeatability, scale, and delivery confidence.</p>
                <p>Contact our engineering and sales teams to align material grades, tolerances and dispatch schedules.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>OEM plastic components</h3>
                  <p>Supported within Prem Industries' prem industries operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Consumer durables</h3>
                  <p>Supported within Prem Industries' prem industries operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Industrial assemblies</h3>
                  <p>Supported within Prem Industries' prem industries operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    03
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>160 to 3000 tons capacity</h3>
                  <p>Supported within Prem Industries' prem industries operations with documented quality checkpoints.</p>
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
                  <h2>Plastic Injection Moulding</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss plastic injection moulding specifications, volumes and delivery schedules with our team.</p>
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
                      src="/home/hero-packaging.webp"
                      alt="Plastic Injection Moulding"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Plastic Injection Moulding — Prem Industries</h3>
                    <p>Plastic Injection Moulding</p>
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
                    src="/home/Innovation.webp"
                    alt="Industrial Manufacturing & Quality Operations"
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>Industrial Manufacturing &amp; Quality Operations</h3>
                  <p>Industrial Manufacturing &amp; Quality Operations</p>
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
                  <h2>More in Prem Industries</h2>
                  <Link href="/products">See All Products</Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/home/hero-packaging.webp"
                    alt="Packaging Solutions"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>01</strong>
                    <span>PREM</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Prem Industries</span>
                  <h3>Packaging Solutions</h3>
                  <Link className="ind-dark-btn" href="/products/packaging-solutions">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/sheetmetal/press-new.webp"
                    alt="Sheet Metal Components"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>02</strong>
                    <span>PREM</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Prem Industries</span>
                  <h3>Sheet Metal Components</h3>
                  <Link className="ind-dark-btn" href="/products/sheet-metal-fabrication">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/home/hero-packaging.webp"
                    alt="Now Entering Chimney and ODM Segment"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>03</strong>
                    <span>PREM</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Prem Industries</span>
                  <h3>Now Entering Chimney and ODM Segment</h3>
                  <Link className="ind-dark-btn" href="/products/chimney-odm">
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



