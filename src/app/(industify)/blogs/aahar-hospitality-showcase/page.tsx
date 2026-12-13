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
  title: "Food-Grade Paper Cups, Plates & Sustainable Serving Formats | Prem Industries",
  description: "Hygienic food-contact paperboard packaging built for quick-service and hospitality.",
  alternates: { canonical: "/blogs/aahar-hospitality-showcase" },
  openGraph: {
    title: "Food-Grade Paper Cups, Plates & Sustainable Serving Formats",
    description: "Hygienic food-contact paperboard packaging built for quick-service and hospitality.",
    url: "/blogs/aahar-hospitality-showcase",
    type: "article",
    images: [{ url: "/unit/Unit4.webp", alt: "Food-grade paper cups and plates" }],
  },
};

export default function BlogArticlePage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/aahar-hospitality-showcase"
        title={"Food-Grade Paper Cups, Plates & Sustainable Serving Formats | Prem Industries"}
        description={"Hygienic food-contact paperboard packaging built for quick-service and hospitality."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "Food-grade paper cups & plates", href: "/blogs/aahar-hospitality-showcase" },
        ]}
        image="/unit/Unit4.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero as="section" className="ba-hero" aria-labelledby="article-title" defaultOffset={144}>
            <Image src="/unit/Unit4.webp" alt="Food-grade paper cups and plates" fill priority sizes="100vw" className="ba-hero-img" />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Food packaging</span>
                <span>21 Mar 2025</span>
                <span>4 min read</span>
              </div>
              <h1 id="article-title">Food-Grade Paper Cups, Plates &amp; Sustainable Serving Formats</h1>
              <p className="ba-hero-lede">Hygienic food-contact paperboard packaging built for quick-service and hospitality.</p>
              <a href="#article-body" className="ba-scroll"><i aria-hidden="true">Ã¢â€ â€œ</i><span>Read article</span></a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Food-grade paper cups &amp; plates</span>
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
                        <a href="#hygienic-food-contact">Virgin food-grade paperboard and leak-proof forming</a>
                    </nav>
                  </details>
                  <p className="ba-intro">Quick-service restaurants, cloud kitchens, and hospitality chains require food-contact paperboard serving formats that combine leak resistance, thermal comfort, and dependable hygienic manufacturing.</p>

                  <div className="ba-section-block">
                    <h2 id="hygienic-food-contact">Virgin food-grade paperboard and leak-proof forming</h2>
                    <p>Manufactured from certified food-contact paperboard with precision ultrasonic or heat-sealed seams, Prem Industries&apos; paper cups and plates maintain structural rigidity for both hot beverages and chilled servings.</p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame">
                        <Image
                          src="/Products/PremPackagingProducts/PAPER CUPS AND PLATES.webp"
                          alt="Food-grade paper cups and plates by Prem Industries"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>Hygienic food-contact paper cups and plates built for QSR, catering, and institutional food service.</figcaption>
                    </figure>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back">Ã¢â€ Â Back to Media Centre</Link>
                    <Link href="/products/paper-cups-and-plates" className="ba-outline">Explore Paper Cups &amp; Plates</Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#hygienic-food-contact">Virgin food-grade paperboard and leak-proof forming</a>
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
              <Link href="/blogs" className="ba-back">View all articles Ã¢â€ â€™</Link>
            </div>
            <div className="ba-related-grid">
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
                <Link href="/blogs/food-packaging-manufacturer" className="ba-related-cta">Read article Ã¢â€ â€™</Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/retort-packaging" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/RETORT PACKAGING.webp"
                    alt="Retort packaging pouches"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Food packaging</span>
                  <span>6 Jul 2025</span>
                </div>
                <h3><Link href="/blogs/retort-packaging">Why Retort Packaging is Gaining Popularity Across Industries</Link></h3>
                <p>A closer look at packaging formats designed around convenience and shelf life.</p>
                <Link href="/blogs/retort-packaging" className="ba-related-cta">Read article Ã¢â€ â€™</Link>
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
                <Link href="/blogs/child-resistant-pouches" className="ba-related-cta">Read article Ã¢â€ â€™</Link>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

