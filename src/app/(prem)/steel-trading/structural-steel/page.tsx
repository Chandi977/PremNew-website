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
  title: "Structural Steel | Prem Industries India Limited",
  description: "MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.",
  alternates: { canonical: "/steel-trading/structural-steel" },
  openGraph: { type: "website", title: "Structural Steel | Prem Industries India Limited", description: "MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.", url: "/steel-trading/structural-steel", images: [{ url: "/Products/Navbar/Steel Profiles in a Polished Warehouse.webp", alt: "Structural steel products at Prem Industries India Limited" }], locale: "en_IN" },
};

export default function StructuralSteelPage() {
  return (
    <>
      <SeoPageScripts
        route="/steel-trading/structural-steel"
        title={"Structural Steel | Prem Industries"}
        description={"MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Steel Trading", href: "/steel-trading" },
          { label: "Structural Steel", href: "/steel-trading/structural-steel" },
        ]}
        image="/Products/Navbar/Steel Profiles in a Polished Warehouse.webp"
      />
      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media"><Image src="/Products/Navbar/Steel Profiles in a Polished Warehouse.webp" alt="Structural steel products at Prem Industries India Limited" fill priority sizes="100vw" className="pm-product-hero-img pm-product-hero-img--photo" /></div>
          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb"><ol>
              <li><Link href="/">Home</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/products">Businesses</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/steel-trading">Steel Trading</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><span className="pm-product-breadcrumbs-current" aria-current="page">Structural Steel</span></li>
            </ol></nav>
            <div className="pm-product-hero-title-wrap"><span className="pm-product-hero-eyebrow">Steel Trading</span><h1 className="pm-product-hero-title">Structural Steel</h1><span className="pm-product-hero-rule" aria-hidden="true" /><p className="pm-product-hero-summary">MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.</p></div>
          </div>
        </header>
        <ProductMotionObserver />
        <article className="corrugated-guide">
          <section className="ind-introduce-section" id="overview"><div className="ind-shell"><AboutSectionReveal><div className="ind-introduce-box">
            <div className="ind-introduce-left"><span className="ind-eyebrow">Steel Trading</span><h2>Structural Steel</h2><p>MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.</p><a className="ind-circle-btn" href="#formats" aria-label="Explore Structural Steel formats"><ArrowRightIcon /></a></div>
            <div className="ind-introduce-right"><div className="ind-badge-frame"><span className="ind-badge-title">Prem Industries India Limited</span><div className="ind-badge-stat"><strong>1977</strong><span>Established</span></div></div></div>
          </div></AboutSectionReveal></div></section>
          <section className="ind-services-section" id="formats"><div className="ind-shell"><AboutSectionReveal><ul className="ind-services-grid">
              <li>
                <div className="ind-service-icon"><FormatIcon kind="boxes" /></div>
                <h3>Construction and infrastructure</h3>
                <p>Steel Trading capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="trays" /></div>
                <h3>Fabrication and structural frameworks</h3>
                <p>Steel Trading capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="pallets" /></div>
                <h3>Heavy engineering projects</h3>
                <p>Steel Trading capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="displays" /></div>
                <h3>Industrial shed and warehouse construction</h3>
                <p>Steel Trading capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
          </ul></AboutSectionReveal></div></section>
          <section className="ind-rating-section" id="ply-specs">
            <div className="ind-rating-left"><div className="ind-rating-left-inner"><h2>Built for Industrial Structural Steel</h2><p>MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.</p><a className="ind-video-link" href="#manufacturing"><span className="ind-video-circle" aria-hidden="true"><ArrowRightIcon /></span><span>Explore Specifications</span></a></div></div>
            <div className="ind-rating-strip" aria-hidden="true"><div className="ind-strip-ribbon"><span className="ind-strip-stars">â˜… â˜… â˜…</span><strong>ISO</strong><span>GRADE STEEL</span></div><div className="ind-strip-line" /><div className="ind-strip-vertical">PREM INDUSTRIES Â· SHEET METAL & STEEL</div></div>
            <div className="ind-rating-right ind-rating-right--cover"><Image src="/Products/Navbar/Steel Profiles in a Polished Warehouse.webp" alt="Structural steel products at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 48vw" /></div>
          </section>
          <section className="ind-principles-section" id="manufacturing"><AboutSectionReveal><div className="ind-shell ind-principles-grid">
            <div className="ind-principles-copy"><h2>Key Capabilities &amp; Highlights</h2>
                  <p>MS angle, channel, beam, plate and pipe for construction, infrastructure and fabrication programmes.</p>
            </div><div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Construction and infrastructure</h3>
                  <p>Supported within Prem Industries&apos; steel trading operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">01</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Fabrication and structural frameworks</h3>
                  <p>Supported within Prem Industries&apos; steel trading operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">02</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Heavy engineering projects</h3>
                  <p>Supported within Prem Industries&apos; steel trading operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">03</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Industrial shed and warehouse construction</h3>
                  <p>Supported within Prem Industries&apos; steel trading operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">04</span>
                </div>
            </div>
          </div></AboutSectionReveal></section>
          <section className="ind-sticky-section" id="applications"><div className="ind-sticky-grid">
            <aside className="ind-sticky-left"><div className="ind-sticky-intro"><h2>Structural Steel</h2><span className="ind-sticky-rule" aria-hidden="true" /><p>Discuss structural steel supply with Prem Industries India Limited.</p><div className="ind-sticky-actions"><Link className="ind-sticky-cta" href="/contact">Contact Us</Link><Link className="ind-sticky-secondary" href="/products">View All Products —</Link></div></div></aside>
            <div className="ind-sticky-right">
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/Products/Navbar/Steel Profiles in a Polished Warehouse.webp" alt="Structural steel products at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>Structural Steel â€” Steel Trading</h3><p>Structural steel products at Prem Industries India Limited</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/infrastructure"><span>View Infrastructure</span><ArrowRightIcon /></Link></div></article>
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/home/hero-steel.webp" alt="Precision Sheet Metal &amp; Steel Processing" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>Precision Sheet Metal &amp; Steel Processing</h3><p>Precision Sheet Metal &amp; Steel Processing</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/quality"><span>Quality &amp; Testing</span><ArrowRightIcon /></Link></div></article>
            </div>
          </div></section>
          <section className="ind-related-section" id="related"><div className="ind-related-overlay" aria-hidden="true" /><div className="ind-shell"><AboutSectionReveal><div className="ind-main-title"><h2>More in Steel Trading</h2><Link href="/products">See All Products</Link></div></AboutSectionReveal><AboutSectionReveal delay={0.08}><div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/home/hero-steel.webp" alt="Steel Trading" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>01</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Steel Trading</span><h3>Steel Trading</h3><Link className="ind-dark-btn" href="/steel-trading">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/Products/Navbar/Industrial Steel Bar Showcase.webp" alt="Bars &amp; Flats" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>02</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Steel Trading</span><h3>Bars &amp; Flats</h3><Link className="ind-dark-btn" href="/steel-trading/bars-flats">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/Products/Navbar/Industrial Metal Sheets Display.webp" alt="Plates &amp; Sheets" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>03</strong><span>STEEL</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Steel Trading</span><h3>Plates &amp; Sheets</h3><Link className="ind-dark-btn" href="/steel-trading/plates-sheets">View Product</Link></div>
              </article>
          </div></AboutSectionReveal></div></section>
        </article>
      </div>
      <p className="product-seo-intro">As structural steel India providers, we supply MS angle, channel, beam, plate, and pipe for construction, infrastructure, and fabrication programmes. Our structural steel fabrication capabilities support heavy engineering projects, industrial shed and warehouse construction across Delhi NCR and North India.</p>
    </>
  );
}



