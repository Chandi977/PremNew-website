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
  title: "Choosing the Right Label: Exploring Our Rollabel™ Label Solutions | Prem Industries",
  description: "Explore label solutions for product identification and brand communication.",
  alternates: { canonical: "/blogs/rollabel-solutions" },
  openGraph: {
    title: "Choosing the Right Label: Exploring Our Rollabel™ Label Solutions",
    description: "Explore label solutions for product identification and brand communication.",
    url: "/blogs/rollabel-solutions",
    type: "article",
    images: [{ url: "/home/hero-packaging.webp", alt: "Rollabel self-adhesive label roll" }],
  },
};

export default function BlogArticlePage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/rollabel-solutions"
        title={"Choosing the Right Label: Exploring Our Rollabel™ Label Solutions | Prem Industries"}
        description={"Explore label solutions for product identification and brand communication."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "Rollabel™ label solutions", href: "/blogs/rollabel-solutions" },
        ]}
        image="/home/hero-packaging.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero as="section" className="ba-hero" aria-labelledby="article-title" defaultOffset={144}>
            <Image src="/home/hero-packaging.webp" alt="Rollabel self-adhesive label roll" fill priority sizes="100vw" className="ba-hero-img" />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Packaging design</span>
                <span>8 Jul 2025</span>
                <span>4 min read</span>
              </div>
              <h1 id="article-title">Choosing the Right Label: Exploring Our Rollabel™ Label Solutions</h1>
              <p className="ba-hero-lede">Explore label solutions for product identification and brand communication.</p>
              <a href="#article-body" className="ba-scroll"><i aria-hidden="true">â†“</i><span>Read article</span></a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Rollabel™ label solutions</span>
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
                        <a href="#matching-substrate-and-adhesive">Matching face stock and adhesive to the application surface</a>
                        <a href="#automation-compatibility">Core accuracy and roll tension for automated lines</a>
                    </nav>
                  </details>
                  <p className="ba-intro">Self-adhesive roll labels carry critical product identity, barcode traceability, and regulatory information across FMCG, logistics, e-commerce, and industrial packaging lines.</p>

                  <div className="ba-section-block">
                    <h2 id="matching-substrate-and-adhesive">Matching face stock and adhesive to the application surface</h2>
                    <p>Selecting the right roll label begins with the surface and environment: corrugated cartons, chilled food containers, curved HDPE bottles, and warehouse pallets each require different adhesive tack and face-stock durability.</p>
                    <p>Rollabel™ solutions cover direct thermal, thermal transfer, chromo paper, and filmic substrates engineered for crisp barcode readability and clean high-speed dispensing.</p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame">
                        <Image
                          src="/Products/PremPackagingProducts/ROLLABEL LABELS.webp"
                          alt="Rollabel self-adhesive label rolls manufactured by Prem Industries"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>Precision-wound Rollabel™ rolls compatible with high-speed automated applicators and thermal printers.</figcaption>
                    </figure>
                  </div>

                  <div className="ba-section-block">
                    <h2 id="automation-compatibility">Core accuracy and roll tension for automated lines</h2>
                    <p>In high-throughput fulfilment centers and bottling lines, inconsistent roll winding or die-cut matrix defects cause costly line stoppages. Controlled slitting, clean die-cutting, and consistent liner release ensure uninterrupted high-speed application.</p>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back">â† Back to Media Centre</Link>
                    <Link href="/products/rollabel-labels" className="ba-outline">Explore Rollabel™ Labels</Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#matching-substrate-and-adhesive">Matching face stock and adhesive to the application surface</a>
                        <a href="#automation-compatibility">Core accuracy and roll tension for automated lines</a>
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
              <article className="ba-related-item">
                <Link href="/blogs/void-tape-tampering" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/VOID TAPE.webp"
                    alt="Tamper-evident packaging and void tapes"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Packaging design</span>
                  <span>18 Jun 2025</span>
                </div>
                <h3><Link href="/blogs/void-tape-tampering">Seal the Deal: How Void Tape Prevents Product Tampering</Link></h3>
                <p>A look at tamper-evident packaging in logistics and distribution.</p>
                <Link href="/blogs/void-tape-tampering" className="ba-related-cta">Read article â†’</Link>
              </article>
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
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
