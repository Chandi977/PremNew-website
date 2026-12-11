import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import {
  ConsistencyAboutHero,
  ConsistencyArrow,
} from "@/components/prem-consistency/ConsistencyPrimitives";
import {
  ScrollReveal,
  ScrollScrubHeading,
} from "@/components/prem-consistency/ScrollDrivenMotion";
import "@/styles/prem-consistency-v2.css";

import { BLOG_ARTICLES } from "@/app/_shared/blog-articles";
import { BlogsJournalClient, type BlogArticle } from "./BlogsJournalClient";
import "./blogs.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-blogs-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-blogs-sans",
  display: "swap",
});

const articles: BlogArticle[] = [
  {
    id: "aahar-2026",
    title: "Prem Industries India Limited at AAHAR 2026, New Delhi",
    excerpt:
      "Prem presented its packaging and manufacturing capabilities to food and hospitality buyers at Bharat Mandapam, New Delhi.",
    category: "Events & exhibitions",
    dateLabel: "10–14 March 2026",
    sortDate: "2026-03-14",
    image: "/aahar/AaharBanner2026.jpeg",
    alt: "Prem Industries India Limited at AAHAR 2026, New Delhi",
    href: "/blogs/aahar-2026-delhi",
  },
  {
    id: "manufacturing-updates-2025",
    title: "Manufacturing Updates: Press Shop, Tool Room & Coil Processing",
    excerpt:
      "Coverage of ongoing manufacturing expansion, OEM execution and capacity upgrades.",
    category: "Manufacturing",
    dateLabel: "4 Apr 2025",
    sortDate: "2025-04-04",
    image: "/img/products/home-hero-packaging.jpg",
    alt: "Prem Industries manufacturing floor",
    href: "/blogs/manufacturing-updates",
  },
  ...BLOG_ARTICLES.map((item) => ({
    id: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    category: item.category,
    dateLabel: item.dateLabel,
    sortDate: item.sortDate,
    image: item.image,
    alt: item.alt,
    href: `/blogs/${item.slug}`,
  })),
];

export default function BlogsPage() {
  return (
    <article
      className={`prem-consistency-page blogs-page ${rubik.variable} ${openSans.variable}`}
    >
      <ConsistencyAboutHero
        className="blogs-hero"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: "Blogs & Insights", href: "/blogs" },
        ]}
        title="Blogs & Insights"
        lede="Explore industry perspectives, product innovations and stories from across Prem Industries."
        image="/img/consistency-v2/journey-01-greater-noida-manufacturing-facility-from-company-catalogue.jpg"
        alt="Prem Industries manufacturing and packaging facility"
        primaryHref="#blogs-journal"
        primaryLabel="Explore articles"
      />

      <section className="pc-shell pc-section">
        <ScrollScrubHeading>
          <div className="blogs-featured-head">
            <h2>Featured story</h2>
            <p>
              Discover our latest featured event and the manufacturing
              capabilities behind it.
            </p>
          </div>
        </ScrollScrubHeading>

        <ScrollReveal>
          <article className="blogs-featured-card">
            <div className="blogs-featured-media">
              <div className="blogs-featured-frame">
                <Image
                  src="/aahar/AaharBanner2026.jpeg"
                  alt="AAHAR 2026 — Event announcement artwork"
                  fill
                  sizes="(max-width: 980px) 100vw, 48vw"
                />
              </div>
              <p className="blogs-featured-caption">
                AAHAR 2026 — Event announcement artwork
              </p>
            </div>

            <div className="blogs-featured-body">
              <div className="blogs-meta-row">
                <span className="blogs-meta-cat">Events &amp; exhibitions</span>
                <span className="blogs-meta-date">10–14 March 2026</span>
              </div>
              <h3>Prem Industries India Limited at AAHAR 2026, New Delhi</h3>
              <p>
                Prem presented its packaging and manufacturing capabilities to
                food and hospitality buyers at Bharat Mandapam, New Delhi.
              </p>
              <Link
                className="blogs-featured-btn"
                href="/blogs/aahar-2026-delhi"
              >
                <span>Read the full coverage</span>
                <ConsistencyArrow />
              </Link>
            </div>
          </article>
        </ScrollReveal>
      </section>

      <BlogsJournalClient articles={articles} />

    </article>
  );
}
