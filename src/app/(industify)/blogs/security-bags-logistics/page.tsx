import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import { FirstFoldHero } from "@/components/sections/AboutFirstFold";
import BlogArticleObserver from "@/components/features/BlogArticleObserver";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/styles/components/blog-article.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-ba-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-ba-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Tamper-Evident Security Bags for High-Value Distribution | Prem Industries",
  description: "Multi-layer co-extruded films and sequential tracking for secure logistics.",
  alternates: { canonical: "/blogs/security-bags-logistics" },
  openGraph: {
    title: "Tamper-Evident Security Bags for High-Value Distribution",
    description: "Multi-layer co-extruded films and sequential tracking for secure logistics.",
    url: "/blogs/security-bags-logistics",
    type: "article",
    images: [{ url: "/unit/Unit4.webp", alt: "Security courier bags" }],
  },
};

export default function BlogArticlePage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/security-bags-logistics"
        title={"Tamper-Evident Security Bags for High-Value Distribution | Prem Industries"}
        description={"Multi-layer co-extruded films and sequential tracking for secure logistics."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "Tamper-evident security bags", href: "/blogs/security-bags-logistics" },
        ]}
        image="/unit/Unit4.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero as="section" className="ba-hero" aria-labelledby="article-title" defaultOffset={144}>
            <Image src="/unit/Unit4.webp" alt="Security courier bags" fill priority sizes="100vw" className="ba-hero-img" />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Flexible packaging</span>
                <span>14 May 2025</span>
                <span>4 min read</span>
              </div>
              <h1 id="article-title">Tamper-Evident Security Bags for High-Value Distribution</h1>
              <p className="ba-hero-lede">Multi-layer co-extruded films and sequential tracking for secure logistics.</p>
              <a href="#article-body" className="ba-scroll"><i aria-hidden="true">“</i><span>Read article</span></a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Tamper-evident security bags</span>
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
                        <a href="#multi-layer-security-features">Co-extruded opacity, welded seams and VOID closures</a>
                    </nav>
                  </details>
                  <p className="ba-intro">Banking documents, electronics, luxury goods, and confidential shipments demand courier bags engineered to expose any unauthorized physical or thermal tampering attempt immediately.</p>

                  <div className="ba-section-block">
                    <h2 id="multi-layer-security-features">Co-extruded opacity, welded seams and VOID closures</h2>
                    <p>Security bags combine opaque black-inner/white-outer co-extruded LDPE films with micro-printed side welds and high-security VOID adhesive strips. Sequential barcoding and tear-off receipts create an auditable chain of custody from dispatch to delivery.</p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame">
                        <Image
                          src="/Products/PremPackagingProducts/SECURITY BAG.webp"
                          alt="Tamper-evident security courier bag"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>Co-extruded security courier bag with sequential tracking and tamper-evident seal closure.</figcaption>
                    </figure>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back"> Back to Media Centre</Link>
                    <Link href="/products/flexible-laminates-pouches" className="ba-outline">Explore Security Bags</Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#multi-layer-security-features">Co-extruded opacity, welded seams and VOID closures</a>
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
              <Link href="/blogs" className="ba-back">View all articles </Link>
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
                <Link href="/blogs/child-resistant-pouches" className="ba-related-cta">Read article </Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/peel-and-seal-bags" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/PEEL AND SEAL BAGS.webp"
                    alt="Peel and seal e-commerce mailer bag"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Flexible packaging</span>
                  <span>27 Jun 2025</span>
                </div>
                <h3><Link href="/blogs/peel-and-seal-bags">Seal the Deal: Why Peel and Seal Bags Are Changing Packaging</Link></h3>
                <p>Convenient closure formats for e-commerce and retail packaging.</p>
                <Link href="/blogs/peel-and-seal-bags" className="ba-related-cta">Read article </Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/cushion-bubble-mailers" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/BUBBLE POUCH.webp"
                    alt="Bubble pouch protective packaging"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Flexible packaging</span>
                  <span>2 May 2025</span>
                </div>
                <h3><Link href="/blogs/cushion-bubble-mailers">Protective Bubble Pouches for Fragile Retail Shipments</Link></h3>
                <p>Lightweight air-cushioning solutions engineered to cut transit damage rates.</p>
                <Link href="/blogs/cushion-bubble-mailers" className="ba-related-cta">Read article </Link>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}



