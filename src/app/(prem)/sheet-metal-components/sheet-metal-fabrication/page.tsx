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
  title: "Sheet Metal Fabrication | Prem Industries India Limited",
  description: "Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.",
  alternates: { canonical: "/sheet-metal-components/sheet-metal-fabrication" },
  openGraph: { type: "website", title: "Sheet Metal Fabrication | Prem Industries India Limited", description: "Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.", url: "/sheet-metal-components/sheet-metal-fabrication", images: [{ url: "/Products/Navbar/Precision Sheet Metal Showcase.webp", alt: "Sheet metal fabrication press shop at Prem Industries India Limited" }], locale: "en_IN" },
};

export default function SheetMetalFabricationPage() {
  return (
    <>
      <SeoPageScripts
        route="/sheet-metal-components/sheet-metal-fabrication"
        title={"Sheet Metal Fabrication | Prem Industries"}
        description={"Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Sheet Metal", href: "/sheet-metal-components" },
          { label: "Sheet Metal Fabrication", href: "/sheet-metal-components/sheet-metal-fabrication" },
        ]}
        image="/Products/Navbar/Precision Sheet Metal Showcase.webp"
      />
      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media"><Image src="/Products/Navbar/Precision Sheet Metal Showcase.webp" alt="Sheet metal fabrication press shop at Prem Industries India Limited" fill priority sizes="100vw" className="pm-product-hero-img pm-product-hero-img--photo" /></div>
          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb"><ol>
              <li><Link href="/">Home</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/products">Businesses</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/sheet-metal-components">Sheet Metal</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><span className="pm-product-breadcrumbs-current" aria-current="page">Sheet Metal Fabrication</span></li>
            </ol></nav>
            <div className="pm-product-hero-title-wrap"><span className="pm-product-hero-eyebrow">Sheet Metal</span><h1 className="pm-product-hero-title">Sheet Metal Fabrication</h1><span className="pm-product-hero-rule" aria-hidden="true" /><p className="pm-product-hero-summary">Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.</p></div>
          </div>
        </header>
        <ProductMotionObserver />
        <article className="corrugated-guide">
          <section className="ind-introduce-section" id="overview"><div className="ind-shell"><AboutSectionReveal><div className="ind-introduce-box">
            <div className="ind-introduce-left"><span className="ind-eyebrow">Sheet Metal</span><h2>Sheet Metal Fabrication</h2><p>Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.</p><a className="ind-circle-btn" href="#formats" aria-label="Explore Sheet Metal Fabrication formats"><ArrowRightIcon /></a></div>
            <div className="ind-introduce-right"><div className="ind-badge-frame"><span className="ind-badge-title">Prem Industries India Limited</span><div className="ind-badge-stat"><strong>1977</strong><span>Established</span></div></div></div>
          </div></AboutSectionReveal></div></section>
          <section className="ind-services-section" id="formats"><div className="ind-shell"><AboutSectionReveal><ul className="ind-services-grid">
              <li>
                <div className="ind-service-icon"><FormatIcon kind="boxes" /></div>
                <h3>Blanking</h3>
                <p>Sheet Metal capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="trays" /></div>
                <h3>Punching</h3>
                <p>Sheet Metal capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="pallets" /></div>
                <h3>Bending</h3>
                <p>Sheet Metal capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="displays" /></div>
                <h3>Forming</h3>
                <p>Sheet Metal capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
          </ul></AboutSectionReveal></div></section>
          <section className="ind-rating-section" id="ply-specs">
            <div className="ind-rating-left"><div className="ind-rating-left-inner"><h2>Built for Industrial Sheet Metal Fabrication</h2><p>From prototype single-offs to production-scale runs, our fabrication facility supports diverse component geometries and material thicknesses. Key capabilities include precision blanking for close-tolerance parts, progressive die stamping for high-volume production, multi-stage forming for complex shapes, and deep drawing for hollow components. We work with carbon steel, stainless steel, aluminium, and coated sheet products, delivering components that meet exacting dimensional and surface finish requirements.</p><a className="ind-video-link" href="#manufacturing"><span className="ind-video-circle" aria-hidden="true"><ArrowRightIcon /></span><span>Explore Specifications</span></a></div></div>
            <div className="ind-rating-strip" aria-hidden="true"><div className="ind-strip-ribbon"><span className="ind-strip-stars">â˜… â˜… â˜…</span><strong>ISO</strong><span>GRADE STEEL</span></div><div className="ind-strip-line" /><div className="ind-strip-vertical">PREM INDUSTRIES Â· SHEET METAL & STEEL</div></div>
            <div className="ind-rating-right ind-rating-right--cover"><Image src="/Products/Navbar/Precision Sheet Metal Showcase.webp" alt="Sheet metal fabrication press shop at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 48vw" /></div>
          </section>
          <section className="ind-principles-section" id="manufacturing"><AboutSectionReveal><div className="ind-shell ind-principles-grid">
            <div className="ind-principles-copy"><h2>Key Capabilities &amp; Highlights</h2>
                  <p>Precision sheet metal fabrication services including blanking, punching, bending, forming and deep drawing for industrial component supply.</p>
                  <p>From prototype single-offs to production-scale runs, our fabrication facility supports diverse component geometries and material thicknesses. Key capabilities include precision blanking for close-tolerance parts, progressive die stamping for high-volume production, multi-stage forming for complex shapes, and deep drawing for hollow components. We work with carbon steel, stainless steel, aluminium, and coated sheet products, delivering components that meet exacting dimensional and surface finish requirements.</p>
            </div><div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Deep drawing</h3>
                  <p>Supported within Prem Industries&apos; sheet metal operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">01</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Precision-engineered sheet metal components</h3>
                  <p>Supported within Prem Industries&apos; sheet metal operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">02</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Press shop components</h3>
                  <p>Supported within Prem Industries&apos; sheet metal operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">03</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Welded assemblies</h3>
                  <p>Supported within Prem Industries&apos; sheet metal operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">04</span>
                </div>
            </div>
          </div></AboutSectionReveal></section>
          <section className="ind-sticky-section" id="applications"><div className="ind-sticky-grid">
            <aside className="ind-sticky-left"><div className="ind-sticky-intro"><h2>Sheet Metal Fabrication</h2><span className="ind-sticky-rule" aria-hidden="true" /><p>Discuss sheet metal fabrication programmes with Prem Industries India Limited.</p><div className="ind-sticky-actions"><Link className="ind-sticky-cta" href="/contact">Contact Us</Link><Link className="ind-sticky-secondary" href="/products">View All Products —</Link></div></div></aside>
            <div className="ind-sticky-right">
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/Products/Navbar/Precision Sheet Metal Showcase.webp" alt="Sheet metal fabrication press shop at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>Sheet Metal Fabrication â€” Sheet Metal</h3><p>Sheet metal fabrication press shop at Prem Industries India Limited</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/infrastructure"><span>View Infrastructure</span><ArrowRightIcon /></Link></div></article>
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/home/hero-steel.webp" alt="Precision Sheet Metal &amp; Steel Processing" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>Precision Sheet Metal &amp; Steel Processing</h3><p>Precision Sheet Metal &amp; Steel Processing</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/quality"><span>Quality &amp; Testing</span><ArrowRightIcon /></Link></div></article>
            </div>
          </div></section>
          <section className="ind-related-section" id="related"><div className="ind-related-overlay" aria-hidden="true" /><div className="ind-shell"><AboutSectionReveal><div className="ind-main-title"><h2>More in Sheet Metal</h2><Link href="/products">See All Products</Link></div></AboutSectionReveal><AboutSectionReveal delay={0.08}><div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/home/hero-steel.webp" alt="Sheet Metal Components" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>01</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Sheet Metal</span><h3>Sheet Metal Components</h3><Link className="ind-dark-btn" href="/sheet-metal-components">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/home/Innovation.webp" alt="Machinery &amp; Technology" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>02</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Sheet Metal</span><h3>Machinery &amp; Technology</h3><Link className="ind-dark-btn" href="/machinery">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp" alt="Custom Injection Moulding" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>03</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Sheet Metal</span><h3>Custom Injection Moulding</h3><Link className="ind-dark-btn" href="/injection-molding/custom-injection-moulding">View Product</Link></div>
              </article>
          </div></AboutSectionReveal></div></section>
        </article>
      </div>
    </>
  );
}



