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
  "Prem Industries paper mailer bags"
],
  alternates: { canonical: "/products/paper-mailer-bags" },
};

export default function PaperMailerBagsPage() {
  return (
    <>
      <SeoPageScripts
        route="/products/paper-mailer-bags"
        title="Paper Mailer Bags | Prem Industries"
        description="Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel & freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Paper Mailer Bags", href: "/products/paper-mailer-bags" },
        ]}
        image="/Products/Navbar/Kraft Mailers in a Modern Factory.webp"
        product={{
          name: "Paper Mailer Bags",
          description: "Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel & freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments.",
          image: "/Products/Navbar/Kraft Mailers in a Modern Factory.webp",
        }}
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/Products/Navbar/Kraft Mailers in a Modern Factory.webp"
              alt="Paper Mailer Bags"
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
                    Paper Mailer Bags
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Prempackaging</span>
              <h1 className="pm-product-hero-title">Paper Mailer Bags</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags.</p>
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
                    <h2>Paper Mailer Bags</h2>
                    <p>Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel &amp; freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments.</p>
                    <a
                      className="ind-circle-btn"
                      href="#formats"
                      aria-label="Explore Paper Mailer Bags formats"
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
                <h3>Peel-and-seal strips</h3>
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
                <h3>Reusable closure</h3>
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
                <h3>Multiple sizes</h3>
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
                <h3>Courier, parcel and freight applications</h3>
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
                <h2>Built for Industrial Paper Mailer Bags</h2>
                <p>Our mailer bag has peel-and-seal strips for easy closure and reuse. Open along the perforated line, remove the strip, and reseal it if you wish to reuse it.</p>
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
                src="/Products/Navbar/Kraft Mailers in a Modern Factory.webp"
                alt="Paper Mailer Bags"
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
                <p>Get an innovative mix of paper and the strength and flexibility of plastic in mailer bags. We manufacture different sizes of paper mailer bags that are used by courier, parcel &amp; freight firms for online order delivery, secure mailing, storage of sensitive data and the secure movement of their client's documents and consignments.</p>
                <p>Our mailer bag has peel-and-seal strips for easy closure and reuse. Open along the perforated line, remove the strip, and reseal it if you wish to reuse it.</p>
                </div>

                <div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Eco-friendly and 100% recyclable</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    01
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Custom sizing available</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    02
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Adhesive strip for multiple reuses</h3>
                  <p>Supported within Prem Industries' prempackaging operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">
                    03
                  </span>
                </div>
                <div className="ind-principle-card">
                  <h3>Decades of paper packaging expertise</h3>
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
                  <h2>Paper Mailer Bags</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>Discuss paper mailer bags specifications, volumes and delivery schedules with our team.</p>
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
                      src="/Products/Navbar/Kraft Mailers in a Modern Factory.webp"
                      alt="Paper Mailer Bags"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Paper Mailer Bags — PremPackaging</h3>
                    <p>Paper Mailer Bags</p>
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
                    src="/Products/Navbar/Flexible Packaging Showcase in Modern Factory.webp"
                    alt="Flexible Laminates & Pouches"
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
                  <h3>Flexible Laminates &amp; Pouches</h3>
                  <Link className="ind-dark-btn" href="/products/flexible-laminates-pouches">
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



