import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import { FirstFoldHero } from "@/components/about/AboutFirstFold";
import BlogArticleObserver from "@/components/blogs/BlogArticleObserver";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/components/blogs/blog-article.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-ba-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-ba-sans", display: "swap" });

export const metadata: Metadata = {
  title: "High-Tonnage Injection Moulding for Consumer Durables | Prem Industries",
  description: "Scaling precision plastic components from 250T to 3000T presses for OEM partners.",
  alternates: { canonical: "/blogs/injection-moulding-oem" },
  openGraph: {
    title: "High-Tonnage Injection Moulding for Consumer Durables",
    description: "Scaling precision plastic components from 250T to 3000T presses for OEM partners.",
    url: "/blogs/injection-moulding-oem",
    type: "article",
    images: [{ url: "/unit/Unit3.webp", alt: "Injection moulding manufacturing line" }],
  },
};

export default function BlogArticlePage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/injection-moulding-oem"
        title={"High-Tonnage Injection Moulding for Consumer Durables | Prem Industries"}
        description={"Scaling precision plastic components from 250T to 3000T presses for OEM partners."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "High-tonnage injection moulding", href: "/blogs/injection-moulding-oem" },
        ]}
        image="/unit/Unit3.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero as="section" className="ba-hero" aria-labelledby="article-title" defaultOffset={144}>
            <Image src="/unit/Unit3.webp" alt="Injection moulding manufacturing line" fill priority sizes="100vw" className="ba-hero-img" />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Manufacturing</span>
                <span>18 Apr 2025</span>
                <span>5 min read</span>
              </div>
              <h1 id="article-title">High-Tonnage Injection Moulding for Consumer Durables</h1>
              <p className="ba-hero-lede">Scaling precision plastic components from 250T to 3000T presses for OEM partners.</p>
              <a href="#article-body" className="ba-scroll"><i aria-hidden="true">â†“</i><span>Read article</span></a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link><span aria-hidden="true">/</span>
                <span aria-current="page">High-tonnage injection moulding</span>
              </div>
            </nav>
          </FirstFoldHero>

          <section id="article-body" className="ba-article-section">
            <div className="ba-shell">
              <div className="ba-article-grid">
                <div className="ba-content">
                  <details className="ba-mobile-toc">
                    <summary>In this article</summary>
                    <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#wide-tonnage-flexibility">250T to 3000T press infrastructure for complete OEM programs</a>
                        <a href="#dimensional-control">Dimensional repeatability and integrated assembly</a>
                    </nav>
                  </details>
                  <p className="ba-intro">Home appliance and consumer durable OEMs rely on high-tonnage injection moulding partners capable of producing large structural cabinets alongside tight-tolerance functional sub-assemblies under one roof.</p>

                  <div className="ba-section-block">
                    <h2 id="wide-tonnage-flexibility">250T to 3000T press infrastructure for complete OEM programs</h2>
                    <p>Operating presses spanning 250 tons through 3000 tons enables Prem Industries to manufacture air cooler bodies, appliance housings, crates, pallets, and precision internal components within a unified quality framework.</p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame">
                        <Image
                          src="/home/hero-packaging.webp"
                          alt="High-tonnage injection moulding line at Prem Industries"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>Automated injection moulding press floor supporting high-volume consumer durable and industrial OEM schedules.</figcaption>
                    </figure>
                  </div>

                  <div className="ba-section-block">
                    <h2 id="dimensional-control">Dimensional repeatability and integrated assembly</h2>
                    <p>Closed-loop process monitoring, in-house mould maintenance, and coordinated sheet metal and packaging capabilities allow OEM buyers to consolidate vendor management and accelerate new-model launches.</p>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back">â† Back to Media Centre</Link>
                    <Link href="/injection-molding" className="ba-outline">Explore Injection Moulding</Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#wide-tonnage-flexibility">250T to 3000T press infrastructure for complete OEM programs</a>
                        <a href="#dimensional-control">Dimensional repeatability and integrated assembly</a>
                  </nav>
                  <div className="ba-tools">
                    <Link href="/contact" className="ba-outline">Request a Quote</Link>
                    <p>Speak with our packaging and manufacturing specialists for custom B2B programs.</p>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </article>

        <section className="ba-related" aria-labelledby="ba-related-heading">
          <div className="ba-shell">
            <div className="ba-related-head">
              <h2 id="ba-related-heading">Related articles</h2>
              <Link href="/blogs" className="ba-back">View all articles â†’</Link>
            </div>
            <div className="ba-related-grid">
              <article className="ba-related-item">
                <Link href="/blogs/child-resistant-pouches" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/CHILD RESISTANT POUCH.webp"
                    alt="Child-resistant pouch packaging"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Flexible packaging</span>
                  <span>7 Aug 2025</span>
                </div>
                <h3><Link href="/blogs/child-resistant-pouches">Why Child-Resistant Pouches Are a Must for Modern Packaging</Link></h3>
                <p>Safety-conscious pouch designs for household and consumer products.</p>
                <Link href="/blogs/child-resistant-pouches" className="ba-related-cta">Read article â†’</Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/food-packaging-manufacturer" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/PACKPRO HONEYCOMB FOOD WRAPPING PAPER.webp"
                    alt="Food packaging and wrapping solutions"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Food packaging</span>
                  <span>19 Jul 2025</span>
                </div>
                <h3><Link href="/blogs/food-packaging-manufacturer">Why Choosing the Right Food Packaging Manufacturer Matters</Link></h3>
                <p>Explore the role of packaging in protecting freshness, safety and product presentation.</p>
                <Link href="/blogs/food-packaging-manufacturer" className="ba-related-cta">Read article â†’</Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/rigid-boxes-luxury" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/RIGID BOXES.webp"
                    alt="Rigid box luxury packaging"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Packaging design</span>
                  <span>9 Jul 2025</span>
                </div>
                <h3><Link href="/blogs/rigid-boxes-luxury">Why Rigid Boxes are Excellent for Luxury Packaging?</Link></h3>
                <p>The role of structural design and presentation in the premium packaging experience.</p>
                <Link href="/blogs/rigid-boxes-luxury" className="ba-related-cta">Read article â†’</Link>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
