import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import { FirstFoldHero } from "@/components/sections/AboutFirstFold";
import BlogArticleObserver from "@/components/features/BlogArticleObserver";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/styles/components/blog-article.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-ba-display",
  display: "swap",
});
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ba-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prem Industries India Limited at AAHAR 2026, New Delhi | Prem Industries",
  description:
    "Prem Industries India Limited at AAHAR 2026, New Delhi — combining decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses.",
  keywords: [
    "Prem Industries AAHAR 2026 New Delhi",
    "Prem Industries exhibition India",
    "manufacturing event Delhi",
    "Prem Industries food processing packaging exhibition",
  ],
  alternates: { canonical: "/blogs/aahar-2026-delhi" },
  openGraph: {
    title: "Prem Industries India Limited at AAHAR 2026, New Delhi",
    description:
      "Prem Industries India Limited presented packaging, injection moulding, kitchen chimneys, and OEM/ODM manufacturing capabilities at AAHAR 2026, Pragati Maidan, New Delhi.",
    url: "/blogs/aahar-2026-delhi",
    type: "article",
    images: [
      {
        url: "/aahar/AaharBanner2026.webp",
        alt: "Prem Industries India Limited at AAHAR 2026, Pragati Maidan, New Delhi",
      },
    ],
  },
};

export default function Aahar2026BlogPage() {
  return (
    <>
      <SeoPageScripts
        route="/blogs/aahar-2026-delhi"
        title="Prem Industries India Limited at AAHAR 2026, New Delhi | Prem Industries"
        description="Prem Industries India Limited at AAHAR 2026, New Delhi — combining decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "AAHAR 2026, New Delhi", href: "/blogs/aahar-2026-delhi" },
        ]}
        image="/aahar/AaharBanner2026.webp"
      />
      <BlogArticleObserver />
      <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
        <article>
          <FirstFoldHero
            as="section"
            className="ba-hero"
            aria-labelledby="article-title"
            defaultOffset={144}
          >
            <Image
              src="/home/hero-packaging.webp"
              alt="Prem Industries packaging and manufacturing facility"
              fill
              priority
              sizes="100vw"
              className="ba-hero-img"
            />
            <div className="ba-shell ba-hero-shell">
              <div className="ba-meta">
                <span>Events &amp; exhibitions</span>
                <span>10–14 March 2026</span>
                <span>3 min read</span>
              </div>
              <h1 id="article-title">
                Prem Industries India Limited at AAHAR 2026, New Delhi
              </h1>
              <p className="ba-hero-lede">
                Presenting smart packaging solutions, advanced injection moulding,
                kitchen chimneys, and OEM/ODM manufacturing capability at
                Pragati Maidan (Bharat Mandapam), New Delhi.
              </p>
              <a href="#article-body" className="ba-scroll">
                <i aria-hidden="true">↓</i>
                <span>Read article</span>
              </a>
            </div>
            <nav className="ba-breadcrumb" aria-label="Breadcrumb">
              <div className="ba-shell">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blogs">Media Centre</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">AAHAR 2026, New Delhi</span>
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
                      <a href="#exhibition-overview">
                        Exhibition overview: Pragati Maidan, New Delhi
                      </a>
                      <a href="#showcase-highlights">
                        Showcase highlights across packaging &amp; OEM/ODM
                      </a>
                      <a href="#buyer-engagements">
                        Buyer engagements and industrial supply continuity
                      </a>
                    </nav>
                  </details>

                  <p className="ba-intro">
                    From March 10 to March 14, 2026, Prem Industries India
                    Limited participated in AAHAR 2026 — The International Food
                    &amp; Hospitality Fair organised by ITPO at Pragati Maidan
                    (Bharat Mandapam), New Delhi — welcoming food, beverage,
                    QSR, retail, and consumer durable buyers at Stall 5F-02-A.
                  </p>

                  <div className="ba-section-block">
                    <h2 id="exhibition-overview">
                      Exhibition overview: Pragati Maidan, New Delhi
                    </h2>
                    <p>
                      Established in 1977, Prem Industries India Limited used
                      AAHAR 2026 as a direct platform to connect decades of
                      industrial manufacturing experience with evolving food,
                      hospitality, and retail supply chains. Visitors engaged
                      directly with our technical and business teams to discuss
                      packaging reliability, barrier protection, and scalable
                      OEM production.
                    </p>
                    <figure className="ba-figure">
                      <div className="ba-figure-frame ba-figure-frame--banner">
                        <Image
                          src="/aahar/AaharBanner2026.webp"
                          alt="Prem Industries India Limited showcase banner for AAHAR 2026 at Stall 5F-02-A, Pragati Maidan, New Delhi"
                          fill
                          sizes="(max-width: 900px) 100vw, 790px"
                          className="ba-figure-img"
                        />
                      </div>
                      <figcaption>
                        Prem Industries India Limited at AAHAR 2026 (10–14 March
                        2026), Stall 5F-02-A, Pragati Maidan, New Delhi.
                      </figcaption>
                    </figure>
                  </div>

                  <div className="ba-section-block">
                    <h2 id="showcase-highlights">
                      Showcase highlights across packaging &amp; OEM/ODM
                    </h2>
                    <p>
                      At Stall 5F-02-A, our exhibition display brought together
                      smart packaging formats alongside our expanding
                      engineering and consumer-appliance manufacturing
                      divisions:
                    </p>
                    <p>
                      Smart packaging solutions covered corrugated boxes, food
                      and retort pouches, flexible laminates, courier and paper
                      bags, printed mono cartons, labels, and speciality
                      tapes designed for food safety, transit durability, and
                      sustainable shelf presentation.
                    </p>
                    <p>
                      Complementing our packaging portfolio, visitors also
                      explored advanced injection moulding components (ranging
                      from 160 to 3000 tons), modular storage crates and bins,
                      and turnkey OEM/ODM manufacturing programs including air
                      coolers and premium kitchen chimneys engineered for
                      durability and modern living.
                    </p>
                  </div>

                  <div className="ba-section-block">
                    <h2 id="buyer-engagements">
                      Buyer engagements and industrial supply continuity
                    </h2>
                    <p>
                      Across the five-day exhibition, Prem Industries India
                      Limited held focused discussions with procurement heads,
                      packaging engineers, and hospitality brands looking for a
                      vertically integrated partner in North India. From initial
                      sampling and in-house tool-room support to repeat-order
                      dispatch across four specialised manufacturing units, our
                      team reinforced a commitment to dependable supply
                      continuity and long-term partnership.
                    </p>
                  </div>

                  <div className="ba-article-end">
                    <Link href="/blogs" className="ba-back">
                      ← Back to Media Centre
                    </Link>
                    <Link href="/products" className="ba-outline">
                      Explore All Products
                    </Link>
                  </div>
                </div>

                <aside className="ba-aside" aria-label="Article navigation">
                  <h2>In this article</h2>
                  <nav className="ba-toc" aria-label="Table of contents">
                    <a href="#exhibition-overview">
                      Exhibition overview: Pragati Maidan, New Delhi
                    </a>
                    <a href="#showcase-highlights">
                      Showcase highlights across packaging &amp; OEM/ODM
                    </a>
                    <a href="#buyer-engagements">
                      Buyer engagements and industrial supply continuity
                    </a>
                  </nav>
                  <div className="ba-tools">
                    <Link href="/contact" className="ba-outline">
                      Request a Quote
                    </Link>
                    <p>
                      Speak with our packaging and manufacturing specialists for
                      custom B2B programs.
                    </p>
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
              <Link href="/blogs" className="ba-back">
                View all articles →
              </Link>
            </div>
            <div className="ba-related-grid">
              <article className="ba-related-item">
                <Link
                  href="/blogs/aahar-hospitality-showcase"
                  className="ba-related-thumb"
                >
                  <Image
                    src="/Products/PremPackagingProducts/PAPER CUPS AND PLATES.webp"
                    alt="Food-grade paper cups and plates"
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="ba-related-img"
                  />
                </Link>
                <div className="ba-meta ba-related-meta">
                  <span>Food packaging</span>
                  <span>21 Mar 2025</span>
                </div>
                <h3>
                  <Link href="/blogs/aahar-hospitality-showcase">
                    Food-Grade Paper Cups, Plates &amp; Sustainable Serving
                    Formats
                  </Link>
                </h3>
                <p>
                  Hygienic food-contact paperboard packaging built for
                  quick-service and hospitality.
                </p>
                <Link
                  href="/blogs/aahar-hospitality-showcase"
                  className="ba-related-cta"
                >
                  Read article →
                </Link>
              </article>

              <article className="ba-related-item">
                <Link
                  href="/blogs/food-packaging-manufacturer"
                  className="ba-related-thumb"
                >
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
                <h3>
                  <Link href="/blogs/food-packaging-manufacturer">
                    Why Choosing the Right Food Packaging Manufacturer Matters
                  </Link>
                </h3>
                <p>
                  Explore the role of packaging in protecting freshness, safety
                  and product presentation.
                </p>
                <Link
                  href="/blogs/food-packaging-manufacturer"
                  className="ba-related-cta"
                >
                  Read article →
                </Link>
              </article>

              <article className="ba-related-item">
                <Link
                  href="/blogs/retort-packaging"
                  className="ba-related-thumb"
                >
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
                <h3>
                  <Link href="/blogs/retort-packaging">
                    Why Retort Packaging is Gaining Popularity Across Industries
                  </Link>
                </h3>
                <p>
                  A closer look at packaging formats designed around convenience
                  and shelf life.
                </p>
                <Link href="/blogs/retort-packaging" className="ba-related-cta">
                  Read article →
                </Link>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}



