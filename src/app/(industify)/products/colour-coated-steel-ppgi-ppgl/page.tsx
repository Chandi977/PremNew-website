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
  title: "Colour-Coated Steel (PPGI / PPGL) | Prem Industries",
  description: "Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets supplied by Prem Industries for roofing, cladding, appliances, and enclosures.",
  keywords: [
  "colour coated steel India",
  "PPGI PPGL steel coils India",
  "pre painted galvanized steel India",
  "Prem Industries colour coated steel"
],
  alternates: { canonical: "/products/colour-coated-steel-ppgi-ppgl" },
};

export default function ColourCoatedSteelPpgiPpglPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/colour-coated-steel-ppgi-ppgl"
        title="Colour-Coated Steel (PPGI / PPGL) | Prem Industries"
        description="Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets supplied by Prem Industries for roofing, cladding, appliances, and enclosures."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Colour-Coated Steel (PPGI / PPGL)", href: "/products/colour-coated-steel-ppgi-ppgl" },
        ]}
        image="/Products/Navbar/Color-Coated Steel in Modern Factory.webp"
        product={{
          name: "Colour-Coated Steel (PPGI / PPGL)",
          description: "Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets for roofing, cladding, appliances, and industrial enclosures.",
          image: "/Products/Navbar/Color-Coated Steel in Modern Factory.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Color-Coated Steel in Modern Factory.webp"
              alt="Colour-Coated Steel (PPGI / PPGL)"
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
                  <Link href="/products">Sheet Metal &amp; Steel Products</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span>
                </li>
                <li>
                  <span className="pm-product-breadcrumbs-current" aria-current="page">
                    Colour-Coated Steel (PPGI / PPGL)
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Sheet Metal &amp; Steel Products</span>
              <h1 className="pm-product-hero-title">Colour-Coated Steel (PPGI / PPGL)</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">Pre-painted galvanized (PPGI) and pre-painted galvalume (PPGL) steel coils and sheets for roofing, cladding, appliances, and industrial enclosures.</p>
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
                    <span className="ind-eyebrow">Sheet Metal &amp; Steel Products</span>
                    <h2>Colour-Coated Steel (PPGI / PPGL)</h2>
                    <p>Through Prem Industries' Sheet Metal &amp; Steel division and group steel companies, we supply precision-processed colour-coated steel (PPGI and PPGL) coils and cut-to-length sheets engineered for durability and weather resistance.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Colour-Coated Steel (PPGI / PPGL) formats"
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
                <h3>Pre-painted galvanized iron (PPGI) and pre-painted galvalume (PPGL) grades</h3>
                <p>Sheet Metal &amp; Steel Products capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="trays" />
                </div>
                <h3>High-durability polyester, SMP, and PVDF coating systems</h3>
                <p>Sheet Metal &amp; Steel Products capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="pallets" />
                </div>
                <h3>Available in slit coils, cut-to-length sheets, and profiled panels</h3>
                <p>Sheet Metal &amp; Steel Products capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
              <li>
                <div className="ind-service-icon">
                  <FormatIcon kind="displays" />
                </div>
                <h3>Consistent colour uniformity and roll-forming workability</h3>
                <p>Sheet Metal &amp; Steel Products capability tailored for industrial specifications and consistent batch delivery.</p>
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
                <h2>Built for Industrial Colour-Coated Steel (PPGI / PPGL)</h2>
                <p>With uniform coil-coating adhesion, formability, and corrosion protection over galvanized and aluminium-zinc substrates, these products serve pre-engineered buildings, HVAC ducting, white goods cabinets, and architectural profiling.</p>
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
                <strong>ISO</strong>
                <span>GRADE STEEL</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                PREM INDUSTRIES · SHEET METAL &amp; STEEL
              </div>
            </div>

            <div className="ind-rating-right ind-rating-right--cover">
              <Image
                src="/Products/Navbar/Color-Coated Steel in Modern Factory.webp"
                alt="Colour-Coated Steel (PPGI / PPGL)"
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
                <p>Through Prem Industries' Sheet Metal &amp; Steel division and group steel companies, we supply precision-processed colour-coated steel (PPGI and PPGL) coils and cut-to-length sheets engineered for durability and weather resistance.</p>
                <p>With uniform coil-coating adhesion, formability, and corrosion protection over galvanized and aluminium-zinc substrates, these products serve pre-engineered buildings, HVAC ducting, white goods cabinets, and architectural profiling.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Superior UV, moisture, and atmospheric corrosion resistance</h3>
                  <p>Supported within Prem Industries' sheet metal &amp; steel products operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Applications in PEB roofing, insulated panels, appliances, and enclosures</h3>
                  <p>Supported within Prem Industries' sheet metal &amp; steel products operations with documented quality checkpoints.</p>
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
                  <h2>Colour-Coated Steel (PPGI / PPGL)</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss colour-coated steel (ppgi / ppgl) specifications, volumes and delivery schedules with our team.</p>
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
                      src="/Products/Navbar/Color-Coated Steel in Modern Factory.webp"
                      alt="Colour-Coated Steel (PPGI / PPGL)"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Colour-Coated Steel (PPGI / PPGL) — Sheet Metal &amp; Steel Products</h3>
                    <p>Colour-Coated Steel (PPGI / PPGL)</p>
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
                    src="/home/hero-steel.webp"
                    alt="Precision Sheet Metal & Steel Processing"
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>Precision Sheet Metal &amp; Steel Processing</h3>
                  <p>Precision Sheet Metal &amp; Steel Processing</p>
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
                  <h2>More in Sheet Metal &amp; Steel Products</h2>
                  <Link href="/products">See All Products</Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Galvanized and Polished Metal Showcase.webp"
                    alt="Galvalume & Stainless Steel"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>01</strong>
                    <span>STEEL</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Sheet Metal &amp; Steel Products</span>
                  <h3>Galvalume &amp; Stainless Steel</h3>
                  <Link className="ind-dark-btn" href="/products/galvalume-stainless-steel">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Industrial Metal Fabrication Showcase.webp"
                    alt="Sheet Metal Fabrication"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>02</strong>
                    <span>STEEL</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Sheet Metal &amp; Steel Products</span>
                  <h3>Sheet Metal Fabrication</h3>
                  <Link className="ind-dark-btn" href="/sheet-metal-components/sheet-metal-fabrication">
                    View Product
                  </Link>
                </div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image
                    src="/Products/Navbar/Industrial Steel Coils and Sheets Showcase.webp"
                    alt="Coils / Processed Steel"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>03</strong>
                    <span>STEEL</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">Sheet Metal &amp; Steel Products</span>
                  <h3>Coils / Processed Steel</h3>
                  <Link className="ind-dark-btn" href="/steel-trading/coils-processed-steel">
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



