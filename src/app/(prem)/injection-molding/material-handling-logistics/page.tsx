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
  title: "Material Handling & Logistics Components | Prem Industries India Limited",
  description: "Prem Industries provides industrial material handling solutions including injection moulded totes, pallets, crates and reusable containers. Our material handling products support manufacturing, warehousing and logistics applications with durable, stackable plastic storage bins and transit packaging designed for efficient material handling across industrial supply chains.",
  alternates: { canonical: "/injection-molding/material-handling-logistics" },
  openGraph: { type: "website", title: "Material Handling & Logistics Components | Prem Industries India Limited", description: "Prem Industries provides industrial material handling solutions including injection moulded totes, pallets, crates and reusable containers. Our material handling products support manufacturing, warehousing and logistics applications with durable, stackable plastic storage bins and transit packaging designed for efficient material handling across industrial supply chains.", url: "/injection-molding/material-handling-logistics", images: [{ url: "/Products/Navbar/Industrial Plastic Logistics Display.webp", alt: "Material handling components at Prem Industries India Limited" }], locale: "en_IN" },
};

export default function MaterialHandlingLogisticsPage() {
  return (
    <>
      <SeoPageScripts
        route="/injection-molding/material-handling-logistics"
        title={"Industrial Totes, Pallets & Material Handling | Prem Industries"}
        description={"Prem Industries provides industrial material handling solutions including injection moulded totes, pallets, crates and reusable containers. Our material handling products support manufacturing, warehousing and logistics applications with durable, stackable plastic storage bins and transit packaging designed for efficient material handling across industrial supply chains."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          { label: "Material Handling & Logistics Components", href: "/injection-molding/material-handling-logistics" },
        ]}
        image="/Products/Navbar/Industrial Plastic Logistics Display.webp"
      />
      <div className="industify-next-body">
        <header className="pm-product-hero pm-product-hero--photo">
          <div className="pm-product-hero-media"><Image src="/Products/Navbar/Industrial Plastic Logistics Display.webp" alt="Material handling components at Prem Industries India Limited" fill priority sizes="100vw" className="pm-product-hero-img pm-product-hero-img--photo" /></div>
          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb"><ol>
              <li><Link href="/">Home</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/products">Businesses</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><Link href="/injection-molding">Injection Moulding</Link><span className="pm-product-breadcrumbs-sep" aria-hidden="true">/</span></li>
              <li><span className="pm-product-breadcrumbs-current" aria-current="page">Material Handling &amp; Logistics Components</span></li>
            </ol></nav>
            <div className="pm-product-hero-title-wrap"><span className="pm-product-hero-eyebrow">Injection Moulding</span><h1 className="pm-product-hero-title">Material Handling &amp; Logistics Components</h1><span className="pm-product-hero-rule" aria-hidden="true" /><p className="pm-product-hero-summary">Prem Industries produces injection moulded material handling and logistics components including pallets, bins, totes and custom containers for supply chain and warehousing applications.</p></div>
          </div>
        </header>
        <ProductMotionObserver />
        <article className="corrugated-guide">
          <section className="ind-introduce-section" id="overview"><div className="ind-shell"><AboutSectionReveal><div className="ind-introduce-box">
            <div className="ind-introduce-left"><span className="ind-eyebrow">Injection Moulding</span><h2>Material Handling &amp; Logistics Components</h2><p>Prem Industries produces injection moulded material handling and logistics components including pallets, bins, totes and custom containers for supply chain and warehousing applications.</p><a className="ind-circle-btn" href="#formats" aria-label="Explore Material Handling &amp; Logistics Components formats"><ArrowRightIcon /></a></div>
            <div className="ind-introduce-right"><div className="ind-badge-frame"><span className="ind-badge-title">Prem Industries India Limited</span><div className="ind-badge-stat"><strong>1977</strong><span>Established</span></div></div></div>
          </div></AboutSectionReveal></div></section>
          <section className="ind-services-section" id="formats"><div className="ind-shell"><AboutSectionReveal><ul className="ind-services-grid">
              <li>
                <div className="ind-service-icon"><FormatIcon kind="boxes" /></div>
                <h3>Industrial plastic pallets</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="trays" /></div>
                <h3>Plastic totes manufacturer India</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="pallets" /></div>
                <h3>Reusable industrial containers</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
              <li>
                <div className="ind-service-icon"><FormatIcon kind="displays" /></div>
                <h3>Plastic storage bins</h3>
                <p>Injection Moulding capability tailored for industrial specifications and consistent batch delivery.</p>
                <a className="ind-more-link" href="#ply-specs"><span>More Details</span><ArrowRightIcon /></a>
              </li>
          </ul></AboutSectionReveal></div></section>
          <section className="ind-rating-section" id="ply-specs">
            <div className="ind-rating-left"><div className="ind-rating-left-inner"><h2>Built for Industrial Material Handling &amp; Logistics Components</h2><p>Components are designed for durability, stackability and efficient material handling across industrial and logistics sectors, supporting reusable industrial containers, plastic storage bins and heavy-duty plastic bins for manufacturing and distribution.</p><a className="ind-video-link" href="#manufacturing"><span className="ind-video-circle" aria-hidden="true"><ArrowRightIcon /></span><span>Explore Specifications</span></a></div></div>
            <div className="ind-rating-strip" aria-hidden="true"><div className="ind-strip-ribbon"><span className="ind-strip-stars">â˜… â˜… â˜…</span><strong>3000T</strong><span>MAX CLAMP</span></div><div className="ind-strip-line" /><div className="ind-strip-vertical">PREM INDUSTRIES Â· INJECTION MOULDING</div></div>
            <div className="ind-rating-right ind-rating-right--cover"><Image src="/Products/Navbar/Industrial Plastic Logistics Display.webp" alt="Material handling components at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 48vw" /></div>
          </section>
          <section className="ind-principles-section" id="manufacturing"><AboutSectionReveal><div className="ind-shell ind-principles-grid">
            <div className="ind-principles-copy"><h2>Key Capabilities &amp; Highlights</h2>
                  <p>Prem Industries produces injection moulded material handling and logistics components including pallets, bins, totes and custom containers for supply chain and warehousing applications.</p>
                  <p>Components are designed for durability, stackability and efficient material handling across industrial and logistics sectors, supporting reusable industrial containers, plastic storage bins and heavy-duty plastic bins for manufacturing and distribution.</p>
            </div><div className="ind-principles-cards">
                <div className="ind-principle-card">
                  <h3>Industrial plastic crates</h3>
                  <p>Supported within Prem Industries&apos; injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">01</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Warehouse plastic pallets</h3>
                  <p>Supported within Prem Industries&apos; injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">02</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Material handling containers</h3>
                  <p>Supported within Prem Industries&apos; injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">03</span>
                </div>
                <div className="ind-principle-card">
                  <h3>Reusable transit packaging</h3>
                  <p>Supported within Prem Industries&apos; injection moulding operations with documented quality checkpoints.</p>
                  <span className="ind-card-num" aria-hidden="true">04</span>
                </div>
            </div>
          </div></AboutSectionReveal></section>
          <section className="ind-sticky-section" id="applications"><div className="ind-sticky-grid">
            <aside className="ind-sticky-left"><div className="ind-sticky-intro"><h2>Material Handling &amp; Logistics Components</h2><span className="ind-sticky-rule" aria-hidden="true" /><p>Discuss material handling and logistics components with Prem Industries India Limited.</p><div className="ind-sticky-actions"><Link className="ind-sticky-cta" href="/contact">Contact Us</Link><Link className="ind-sticky-secondary" href="/products">View All Products —</Link></div></div></aside>
            <div className="ind-sticky-right">
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/Products/Navbar/Industrial Plastic Logistics Display.webp" alt="Material handling components at Prem Industries India Limited" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>Material Handling &amp; Logistics Components â€” Injection Moulding</h3><p>Material handling components at Prem Industries India Limited</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/infrastructure"><span>View Infrastructure</span><ArrowRightIcon /></Link></div></article>
              <article className="ind-showcase-row"><div className="ind-showcase-media"><Image src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp" alt="High-Tonnage Injection Moulding Operations (160Tâ€“3,000T)" fill sizes="(max-width: 980px) 100vw, 42vw" /></div><div className="ind-showcase-body"><h3>High-Tonnage Injection Moulding Operations (160Tâ€“3,000T)</h3><p>High-Tonnage Injection Moulding Operations (160Tâ€“3,000T)</p><span className="ind-showcase-divider" aria-hidden="true" /><Link className="ind-showcase-link" href="/quality"><span>Quality &amp; Testing</span><ArrowRightIcon /></Link></div></article>
            </div>
          </div></section>
          <section className="ind-related-section" id="related"><div className="ind-related-overlay" aria-hidden="true" /><div className="ind-shell"><AboutSectionReveal><div className="ind-main-title"><h2>More in Injection Moulding</h2><Link href="/products">See All Products</Link></div></AboutSectionReveal><AboutSectionReveal delay={0.08}><div className="ind-triple-grid">
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/Products/Navbar/Precision Plastic Components on Factory Floor.webp" alt="Custom Injection Moulding" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>01</strong><span>MOULD</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Injection Moulding</span><h3>Custom Injection Moulding</h3><Link className="ind-dark-btn" href="/injection-molding/custom-injection-moulding">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/Products/Navbar/Industrial Plastic Components Display.webp" alt="Consumer Durable Components" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>02</strong><span>MOULD</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Injection Moulding</span><h3>Consumer Durable Components</h3><Link className="ind-dark-btn" href="/injection-molding/consumer-durable-components">View Product</Link></div>
              </article>
              <article className="ind-blog-card">
                <div className="ind-blog-media">
                  <Image src="/home/Innovation.webp" alt="Machinery &amp; Technology" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="ind-date-badge" aria-hidden="true"><strong>03</strong><span>MOULD</span></div>
                </div>
                <div className="ind-blog-body"><span className="ind-blog-cat">Injection Moulding</span><h3>Machinery &amp; Technology</h3><Link className="ind-dark-btn" href="/machinery">View Product</Link></div>
              </article>
          </div></AboutSectionReveal></div></section>
        </article>
      </div>
    </>
  );
}



