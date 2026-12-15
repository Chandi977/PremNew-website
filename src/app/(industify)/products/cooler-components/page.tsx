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
  title: "Cooler Components | Prem Industries",
  description: "We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.",
  keywords: [
  "cooler components India",
  "cooler parts manufacturer India",
  "appliance cooler components India",
  "Prem Industries cooler components"
],
  alternates: { canonical: "/products/cooler-components" },
};

export default function CoolerComponentsPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/cooler-components"
        title="Cooler Components | Prem Industries"
        description="We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Cooler Components", href: "/products/cooler-components" },
        ]}
        image="/Products/Navbar/Industrial Plastic Components Showcase.webp"
        product={{
          name: "Cooler Components",
          description: "We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.",
          image: "/Products/Navbar/Industrial Plastic Components Showcase.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Industrial Plastic Components Showcase.webp"
              alt="Cooler Components"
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
                    Cooler Components
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Injection Moulding Products</span>
              <h1 className="pm-product-hero-title">Cooler Components</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.</p>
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
                    <h2>Cooler Components</h2>
                    <p>We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Cooler Components formats"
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
                <h3>Cooler Bodies and Outer Cabinets</h3>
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
                <h3>Front Grills and Louvers</h3>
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
                <h3>Water Tank Housings</h3>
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
                <h3>Blower and Fan Assemblies</h3>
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
                <h2>Built for Industrial Cooler Components</h2>
                <p>We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.</p>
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
                src="/Products/Navbar/Industrial Plastic Components Showcase.webp"
                alt="Cooler Components"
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
                <p>We manufacture cooler bodies, front grills, louvers, water tank housings, blower and fan assemblies, motor mounts, structural frames, plastic ducts, and assembly-ready sub-components.</p>
                <p>Contact our engineering and sales teams to align material grades, tolerances and dispatch schedules.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Motor Mounts and Structural Frames</h3>
                  <p>Supported within Prem Industries' injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Plastic Ducts and Internal Functional Parts</h3>
                  <p>Supported within Prem Industries' injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Assembly-ready sub-components</h3>
                  <p>Supported within Prem Industries' injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    03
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
                  <h2>Cooler Components</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss cooler components specifications, volumes and delivery schedules with our team.</p>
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
                      src="/Products/Navbar/Industrial Plastic Components Showcase.webp"
                      alt="Cooler Components"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Cooler Components — Injection Moulding</h3>
                    <p>Cooler Components</p>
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



