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
  title: "Press Shop Services | Prem Industries",
  description:
    "Prem Industries India Limited's Press Shop converts flat sheet blanks into precision components through stamping, pressing, piercing, and forming across 40 to 650 ton presses.",
  keywords: [
    "press shop services India",
    "sheet metal pressing India",
    "metal stamping services India",
    "Prem Industries press shop",
  ],
  alternates: { canonical: "/press-shop" },
};

export default function PressShopPage() {
  return (
    <>
      <SeoPageScripts
        route="/press-shop"
        title="Press Shop Services | Prem Industries"
        description="Prem Industries India Limited's Press Shop converts flat sheet blanks into precision components through stamping, pressing, piercing, and forming across 40 to 650 ton presses."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Press Shop Services", href: "/press-shop" },
        ]}
        image="/sheetmetal/press-new.webp"
      />

      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media">
            <Image
              src="/sheetmetal/press-new.webp"
              alt="Press Shop at Prem Industries India Limited"
              fill
              priority
              sizes="100vw"
              className="pm-product-hero-img pm-product-hero-img--photo"
            />
          </div>

          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">
                    /
                  </span>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                  <span className="pm-product-breadcrumbs-sep" aria-hidden="true">
                    /
                  </span>
                </li>
                <li>
                  <span className="pm-product-breadcrumbs-current" aria-current="page">
                    Press Shop Services
                  </span>
                </li>
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              <span className="pm-product-hero-eyebrow">Sheet Metal &amp; Press Shop</span>
              <h1 className="pm-product-hero-title">Press Shop Services</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              <p className="pm-product-hero-summary">
                Full range of hydraulic, mechanical, and servo presses from 40
                tons to 650 tons for stamping, pressing, piercing, and forming
                white-goods and industrial components.
              </p>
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
                    <span className="ind-eyebrow">40 to 650 Ton Press Capacity</span>
                    <h2>Precision Stamping, Piercing &amp; Forming</h2>
                    <p>
                      Prem Industries India Limited&apos;s Press Shop converts
                      flat sheet blanks into intricate components for white
                      goods, appliances, and industrial OEMs. Supported by an
                      in-house tool room and powder coating paint shop, every
                      batch is built for dimensional repeatability.
                    </p>
                    <a
                      className="ind-circle-btn"
                      href="#press-lines"
                      aria-label="Explore Press Shop lines"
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

          <section className="ind-services-section" id="press-lines">
            <div className="ind-shell">
              <AboutSectionReveal>
                <ul className="ind-services-grid">
                  <li>
                    <div className="ind-service-icon">
                      <FormatIcon kind="boxes" />
                    </div>
                    <h3>JH21 Series (C Frame)</h3>
                    <p>
                      45, 60, 63, 110, 160, and 250 Ton single-crank presses for
                      small brackets, piercing, and high-speed stamping.
                    </p>
                    <a className="ind-more-link" href="#specifications">
                      <span>More Details</span>
                      <ArrowRightIcon />
                    </a>
                  </li>

                  <li>
                    <div className="ind-service-icon">
                      <FormatIcon kind="pallets" />
                    </div>
                    <h3>JB36 Series (H Frame)</h3>
                    <p>
                      315 and 650 Ton double-crank presses engineered for
                      medium-to-large appliance panels and deep-draw parts.
                    </p>
                    <a className="ind-more-link" href="#specifications">
                      <span>More Details</span>
                      <ArrowRightIcon />
                    </a>
                  </li>

                  <li>
                    <div className="ind-service-icon">
                      <FormatIcon kind="displays" />
                    </div>
                    <h3>In-House Tool Room</h3>
                    <p>
                      Milling, drilling, MIG/TIG/SPOT welding, surface
                      grinding, and lathe machining for preventive die
                      maintenance.
                    </p>
                    <a className="ind-more-link" href="#specifications">
                      <span>More Details</span>
                      <ArrowRightIcon />
                    </a>
                  </li>
                </ul>
              </AboutSectionReveal>
            </div>
          </section>

          <section className="ind-rating-section" id="specifications">
            <div className="ind-rating-left">
              <div className="ind-rating-left-inner">
                <h2>Built for White Goods &amp; OEM Supply</h2>
                <p>
                  Our Press Shop combines a complete 40 to 650 ton press lineup
                  with an integrated powder coating paint shop and preventive
                  tool maintenance. From blanking and piercing to finished
                  stamped assemblies, we deliver consistent quality for
                  high-volume production lines.
                </p>
                <a className="ind-video-link" href="#capabilities">
                  <span className="ind-video-circle" aria-hidden="true">
                    <ArrowRightIcon />
                  </span>
                  <span>View Equipment Summary</span>
                </a>
              </div>
            </div>

            <div className="ind-rating-strip" aria-hidden="true">
              <div className="ind-strip-ribbon">
                <span className="ind-strip-stars">40–650T</span>
                <strong>PRESS</strong>
                <span>SHOP</span>
              </div>
              <div className="ind-strip-line" />
              <div className="ind-strip-vertical">
                PREM INDUSTRIES · PRESS SHOP &amp; TOOL ROOM
              </div>
            </div>

            <div className="ind-rating-right ind-rating-right--cover">
              <Image
                src="/unit/Unit3.webp"
                alt="Prem Industries manufacturing unit housing press shop operations"
                fill
                sizes="(max-width: 980px) 100vw, 48vw"
              />
            </div>
          </section>

          <section className="ind-principles-section" id="capabilities">
            <AboutSectionReveal>
              <div className="ind-shell ind-principles-grid">
                <div className="ind-principles-copy">
                  <h2>Installed Machinery &amp; Support</h2>
                  <p>
                    Full range of presses from 40 tons to 650 tons covering all
                    sheet metal materials required for white-goods and
                    industrial OEM manufacturing.
                  </p>
                  <p>
                    Equipped with a dedicated in-house tool room for immediate
                    die servicing and a powder coating paint shop for
                    ready-to-assemble surface finishing.
                  </p>
                </div>

                <div className="ind-principles-cards">
                  <div className="ind-principle-card">
                    <h3>JH21 C-Frame Presses</h3>
                    <p>45, 60, 63, 110, 160 &amp; 250 Ton capacities.</p>
                    <span className="ind-card-num" aria-hidden="true">
                      01
                    </span>
                  </div>

                  <div className="ind-principle-card">
                    <h3>JB36 H-Frame Double Crank</h3>
                    <p>315 &amp; 650 Ton heavy-duty stamping presses.</p>
                    <span className="ind-card-num" aria-hidden="true">
                      02
                    </span>
                  </div>

                  <div className="ind-principle-card">
                    <h3>In-House Tool Room</h3>
                    <p>
                      Milling, Drilling, MIG/TIG/SPOT Welding, Surface Grinder
                      &amp; Lathe.
                    </p>
                    <span className="ind-card-num" aria-hidden="true">
                      03
                    </span>
                  </div>

                  <div className="ind-principle-card">
                    <h3>Powder Coating Paint Shop</h3>
                    <p>
                      Integrated surface finishing for corrosion protection and
                      OEM specs.
                    </p>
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
                  <h2>Press Shop Services</h2>
                  <span className="ind-sticky-rule" aria-hidden="true" />
                  <p>
                    Discuss stamping, pressing, or custom sheet metal tool
                    requirements with Prem Industries India Limited.
                  </p>
                  <div className="ind-sticky-actions">
                    <Link className="ind-sticky-cta" href="/contact">
                      Contact Us
                    </Link>
                    <Link
                      className="ind-sticky-secondary"
                      href="/sheet-metal-components"
                    >
                      Sheet Metal Hub —
                    </Link>
                  </div>
                </div>
              </aside>

              <div className="ind-sticky-right">
                <article className="ind-showcase-row">
                  <div className="ind-showcase-media">
                    <Image
                      src="/sheetmetal/press-new.webp"
                      alt="Hydraulic and mechanical presses at Prem Industries"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Stamping &amp; Forming Lines</h3>
                    <p>
                      40 to 650 ton mechanical, hydraulic, and servo press lines
                      for repeat OEM production.
                    </p>
                    <span className="ind-showcase-divider" aria-hidden="true" />
                    <Link className="ind-showcase-link" href="/machinery">
                      <span>View Machinery</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>

                <article className="ind-showcase-row">
                  <div className="ind-showcase-media">
                    <Image
                      src="/sheetmetal/tool.webp"
                      alt="In-house tool room at Prem Industries"
                      fill
                      sizes="(max-width: 980px) 100vw, 42vw"
                    />
                  </div>
                  <div className="ind-showcase-body">
                    <h3>Preventive Tool Room</h3>
                    <p>
                      Dedicated in-house tool and die maintenance ensuring zero
                      unexpected line downtime.
                    </p>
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
                  <h2>Related Sheet Metal Services</h2>
                  <Link href="/sheet-metal-components">
                    Explore Sheet Metal
                  </Link>
                </div>
              </AboutSectionReveal>

              <AboutSectionReveal delay={0.08}>
                <div className="ind-triple-grid">
                  <article className="ind-blog-card">
                    <div className="ind-blog-media">
                      <Image
                        src="/sheetmetal/slitting-1.webp"
                        alt="Coil Slitting Machine"
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                      />
                      <div className="ind-date-badge" aria-hidden="true">
                        <strong>01</strong>
                        <span>COIL</span>
                      </div>
                    </div>
                    <div className="ind-blog-body">
                      <span className="ind-blog-cat">Sheet Metal</span>
                      <h3>Slitting Machine</h3>
                      <Link className="ind-dark-btn" href="/slitting-machine">
                        View Service
                      </Link>
                    </div>
                  </article>

                  <article className="ind-blog-card">
                    <div className="ind-blog-media">
                      <Image
                        src="/sheetmetal/ctl-1.webp"
                        alt="Cut To Length Machine"
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                      />
                      <div className="ind-date-badge" aria-hidden="true">
                        <strong>02</strong>
                        <span>CTL</span>
                      </div>
                    </div>
                    <div className="ind-blog-body">
                      <span className="ind-blog-cat">Sheet Metal</span>
                      <h3>CTL Machine</h3>
                      <Link className="ind-dark-btn" href="/ctl-machine">
                        View Service
                      </Link>
                    </div>
                  </article>

                  <article className="ind-blog-card">
                    <div className="ind-blog-media">
                      <Image
                        src="/sheetmetal/shearing-1.webp"
                        alt="Shearing Machine"
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                      />
                      <div className="ind-date-badge" aria-hidden="true">
                        <strong>03</strong>
                        <span>SHEAR</span>
                      </div>
                    </div>
                    <div className="ind-blog-body">
                      <span className="ind-blog-cat">Sheet Metal</span>
                      <h3>Shearing Machine</h3>
                      <Link className="ind-dark-btn" href="/shearing-machine">
                        View Service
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
