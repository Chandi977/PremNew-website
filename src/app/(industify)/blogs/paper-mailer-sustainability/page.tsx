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
  title: "Transitioning E-Commerce Dispatch to Recyclable Paper Mailers | Prem Industries",
  description: "Reducing single-use plastics in parcel delivery without sacrificing tear resistance.",
  alternates: { canonical: "/blogs/paper-mailer-sustainability" },
  openGraph: {
    title: "Transitioning E-Commerce Dispatch to Recyclable Paper Mailers",
    description: "Reducing single-use plastics in parcel delivery without sacrificing tear resistance.",
    url: "/blogs/paper-mailer-sustainability",
    type: "article",
    images: [{ url: "/unit/Unit3.webp", alt: "Paper mailer bags" }],
  },
};

export default function BlogArticlePage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/paper-mailer-sustainability"
        title={"Transitioning E-Commerce Dispatch to Recyclable Paper Mailers | Prem Industries"}
        description={"Reducing single-use plastics in parcel delivery without sacrificing tear resistance."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "Recyclable paper mailers", href: "/blogs/paper-mailer-sustainability" },
        ]}
        image="/unit/Unit3.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero as="section" className="ba-hero" aria-labelledby="article-title" defaultOffset={144}>
            <Image src="/unit/Unit3.webp" alt="Paper mailer bags" fill priority sizes="100vw" className="ba-hero-img" />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Corrugated packaging</span>
                <span>28 May 2025</span>
                <span>4 min read</span>
              </div>
              <h1 id="article-title">Transitioning E-Commerce Dispatch to Recyclable Paper Mailers</h1>
              <p className="ba-hero-lede">Reducing single-use plastics in parcel delivery without sacrificing tear resistance.</p>
              <a href="#article-body" className="ba-scroll"><i aria-hidden="true">â†“</i><span>Read article</span></a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Recyclable paper mailers</span>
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
                        <a href="#strength-without-plastic">High-GSM kraft engineering for courier handling</a>
                        <a href="#circular-brand-commitments">Supporting corporate ESG and EPR targets</a>
                    </nav>
                  </details>
                  <p className="ba-intro">As major marketplaces and D2C brands phase down single-use poly mailers, high-tensile kraft paper mailer bags provide a scalable, curbside-recyclable alternative engineered for courier durability.</p>

                  <div className="ba-section-block">
                    <h2 id="strength-without-plastic">High-GSM kraft engineering for courier handling</h2>
                    <p>Engineered from high-burst virgin kraft paper with reinforced side gussets and hot-melt peel-and-seal closures, modern paper mailers resist tearing, abrasion, and bursting across automated sorting belts.</p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame">
                        <Image
                          src="/Products/PremPackagingProducts/PAPER MAILER BAGS.webp"
                          alt="Recyclable kraft paper mailer bags by Prem Industries"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>High-tensile kraft paper mailers designed for sustainable e-commerce apparel and retail dispatch.</figcaption>
                    </figure>
                  </div>

                  <div className="ba-section-block">
                    <h2 id="circular-brand-commitments">Supporting corporate ESG and EPR targets</h2>
                    <p>Transitioning standard parcel SKUs to paper mailers simplifies Extended Producer Responsibility (EPR) compliance while offering clean, matte printability for brand storytelling.</p>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back">â† Back to Media Centre</Link>
                    <Link href="/products/paper-mailer-bags" className="ba-outline">Explore Paper Mailer Bags</Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                        <a href="#strength-without-plastic">High-GSM kraft engineering for courier handling</a>
                        <a href="#circular-brand-commitments">Supporting corporate ESG and EPR targets</a>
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
                <Link href="/blogs/2-ply-corrugated-mailer" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/2 PLY CORRUGATED MAILER BAGS.webp"
                    alt="2 ply corrugated mailer bags"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Corrugated packaging</span>
                  <span>1 Jul 2025</span>
                </div>
                <h3><Link href="/blogs/2-ply-corrugated-mailer">Why 2 Ply Corrugated Mailer Bags Might Be Your Smartest Packaging Move Yet</Link></h3>
                <p>Explore corrugated mailers as a practical packaging option for shipping.</p>
                <Link href="/blogs/2-ply-corrugated-mailer" className="ba-related-cta">Read article â†’</Link>
              </article>
              <article className="ba-related-item">
                <Link href="/blogs/corrugated-structural-protection" className="ba-related-thumb">
                  <Image
                    src="/Products/PremPackagingProducts/CORRUGATED BOXES.webp"
                    alt="Corrugated shipping boxes"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Corrugated packaging</span>
                  <span>10 Jun 2025</span>
                </div>
                <h3><Link href="/blogs/corrugated-structural-protection">Vertical Integration in Corrugated Box Manufacturing</Link></h3>
                <p>How automated board lines and rotary converting ensure consistent transit strength.</p>
                <Link href="/blogs/corrugated-structural-protection" className="ba-related-cta">Read article â†’</Link>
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
