import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/styles/components/business-detail.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-bd-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-bd-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Steel trading | Prem Industries India Limited",
  description: "We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India.",
  keywords: ["steel trading India", "MS angle supplier", "MS channel supplier", "MS beam supplier", "steel supplier Delhi NCR", "OEM steel supply", "structural steel trading", "GP sheet supplier", "CR sheet supplier", "HR coil supplier"],
  alternates: { canonical: "/steel-trading" },
  openGraph: {
    type: "website",
    title: "Steel trading | Prem Industries India Limited",
    description: "We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India.",
    url: "/steel-trading",
    images: [{ url: "/home/sector-steelsector.webp", alt: "Steel sector at Prem Industries India Limited" }],
    locale: "en_IN",
  },
};

export default function SteelTradingPage() {
  return (
    <>
      <SeoPageScripts
        route="/steel-trading"
        title="Steel Trading"
        description="We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Steel Trading", href: "/steel-trading" },
        ]}
        image="/home/sector-steelsector.webp"
      />
      <p className="product-seo-intro">
        As a steel trading India company, Prem Industries serves as a steel supplier Delhi NCR and OEM steel supply partner. We offer structural steel trading including MS angle supplier, MS channel supplier, and MS beam supplier products, along with GP sheet supplier, CR sheet supplier, and HR coil supplier capabilities. Our structural steel India range supports construction steel supplier and infrastructure steel Delhi NCR requirements, with MS round bar supplier, MS square bar supplier, MS flat supplier, and MS chequered plate supplier options. We supply GC sheet supplier, GP sheet supplier, CR sheet supplier, HR coil supplier, HR sheet supplier, and GPSP sheet supplier products for appliance steel sheet supplier needs. For hollow section requirements, we provide MS square pipe supplier, MS rectangular pipe supplier, MS round pipe supplier products as a structural pipe supplier and mechanical steel tube supplier. We also offer processed steel coils including GP coil supplier and HR coil supplier products, cut to length sheets, and slit coils supplier services as GP HR coil trader partners.
      </p>
      <article className={`bd-page ${rubik.variable} ${openSans.variable}`}>
        <header className="bd-hero">
          <div className="bd-hero-media">
            <Image src="/home/sector-steelsector.webp" alt="Steel sector at Prem Industries India Limited" fill priority sizes="100vw" className="bd-hero-img" />
          </div>
          <div className="bd-shell bd-hero-inner">
            <nav aria-label="Breadcrumb" className="bd-breadcrumb">
              <ol>
                <li className="bd-breadcrumb-item"><Link href="/">Home</Link><span className="bd-breadcrumb-sep" aria-hidden="true">/</span></li>
                <li className="bd-breadcrumb-item"><Link href="/products">Businesses</Link><span className="bd-breadcrumb-sep" aria-hidden="true">/</span></li>
                <li className="bd-breadcrumb-item"><span className="bd-breadcrumb-current" aria-current="page">Steel Trading</span></li>
              </ol>
            </nav>
            <div className="bd-hero-title-wrap"><h1 className="bd-hero-title">Steel Trading</h1></div>
          </div>
        </header>

        <div className="bd-sidebarpage">
          <div className="bd-shell">
            <div className="bd-inner">
              <div className="bd-main">
                <div className="bd-content">
                  <AboutSectionReveal>
                    <p className="bd-lede">We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India.</p>
                  </AboutSectionReveal>
                  <AboutSectionReveal delay={0.08}>
                    <div className="bd-features">
                      <h3 className="bd-features-heading">Division Details</h3>
                      <ul className="bd-feature-list">
                        <li className="bd-feature-item">MS Angle</li>
                        <li className="bd-feature-item">MS Channel</li>
                        <li className="bd-feature-item">MS Beam</li>
                        <li className="bd-feature-item">MS Round Bar</li>
                        <li className="bd-feature-item">MS Square Bar</li>
                        <li className="bd-feature-item">MS Flat</li>
                        <li className="bd-feature-item">MS Plate</li>
                        <li className="bd-feature-item">MS Square Pipe</li>
                        <li className="bd-feature-item">MS Rectangular Pipe</li>
                        <li className="bd-feature-item">MS Round Pipe</li>
                        <li className="bd-feature-item">GC Sheet</li>
                        <li className="bd-feature-item">MS Chequered Plate</li>
                        <li className="bd-feature-item">GP Sheet</li>
                        <li className="bd-feature-item">GP Coil</li>
                        <li className="bd-feature-item">CR Sheet</li>
                        <li className="bd-feature-item">HR Coil</li>
                        <li className="bd-feature-item">HR Sheet</li>
                        <li className="bd-feature-item">GPSP Sheet</li>
                        <li className="bd-feature-item">Chaukhat</li>
                        <li className="bd-feature-item">Planks</li>
                      </ul>
                    </div>
                  </AboutSectionReveal>
                  <div className="bd-media-blocks">
                    <AboutSectionReveal>
                      <div className="bd-media-block">
                        <h3 className="bd-media-heading">Coil processing materials</h3>
                        <Image src="/sheetmetal/slitting-1.webp" alt="Steel coil processing materials at Prem Industries India Limited" fill sizes="(max-width: 768px) 100vw, (max-width: 1250px) 48vw, 600px" className="bd-media-img" style={{ aspectRatio: "16 / 10" }} />
                      </div>
                    </AboutSectionReveal>
                  </div>
                  <AboutSectionReveal delay={0.1}>
                    <div className="bd-cta">
                      <h3 className="bd-cta-title">Steel Trading</h3>
                      <p>Discuss steel trading and supply with Prem Industries India Limited.</p>
                      <Link href="/contact" className="bd-cta-link">Contact Us</Link>
                    </div>
                  </AboutSectionReveal>
                </div>
              </div>
              <aside className="bd-sidebar">
                <AboutSectionReveal delay={0.1}>
                  <div className="bd-related">
                    <h3 className="bd-related-heading">More in this division</h3>
                    <ul className="bd-related-list">
                      <li className="bd-related-item"><Link href="/steel-trading/structural-steel">Structural Steel</Link></li>
                      <li className="bd-related-item"><Link href="/steel-trading/bars-flats">Bars &amp; Flats</Link></li>
                      <li className="bd-related-item"><Link href="/steel-trading/plates-sheets">Plates &amp; Sheets</Link></li>
                      <li className="bd-related-item"><Link href="/steel-trading/pipes-hollow-sections">Pipes &amp; Hollow Sections</Link></li>
                      <li className="bd-related-item"><Link href="/steel-trading/coils-processed-steel">Coils / Processed Steel</Link></li>
                    </ul>
                  </div>
                </AboutSectionReveal>
              </aside>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}


