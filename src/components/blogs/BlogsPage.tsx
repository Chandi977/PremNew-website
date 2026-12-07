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
    id: "child-resistant-pouches",
    title: "Why Child-Resistant Pouches Are a Must for Modern Packaging",
    excerpt:
      "Safety-conscious pouch designs for household and consumer products.",
    category: "Flexible packaging",
    dateLabel: "7 Aug 2025",
    sortDate: "2025-08-07",
    image: "/Products/PremPackagingProducts/CHILD RESISTANT POUCH.png",
    alt: "Child-resistant pouch packaging",
    href: "/products/flexible-laminates-pouches",
  },
  {
    id: "food-packaging-manufacturer",
    title: "Why Choosing the Right Food Packaging Manufacturer Matters",
    excerpt:
      "Explore the role of packaging in protecting freshness, safety and product presentation.",
    category: "Food packaging",
    dateLabel: "19 Jul 2025",
    sortDate: "2025-07-19",
    image: "/Products/PremPackagingProducts/PACKPRO HONEYCOMB FOOD WRAPPING PAPER.png",
    alt: "Food packaging and wrapping solutions",
    href: "/products/offset-printed-cartons-folding-cartons",
  },
  {
    id: "rigid-boxes-luxury",
    title: "Why Rigid Boxes are Excellent for Luxury Packaging?",
    excerpt:
      "The role of structural design and presentation in the premium packaging experience.",
    category: "Packaging design",
    dateLabel: "9 Jul 2025",
    sortDate: "2025-07-09",
    image: "/Products/PremPackagingProducts/RIGID BOXES.png",
    alt: "Rigid box luxury packaging",
    href: "/products/rigid-boxes",
  },
  {
    id: "rollabel-solutions",
    title: "Choosing the Right Label: Exploring Our Rollabel™ Label Solutions",
    excerpt:
      "Explore label solutions for product identification and brand communication.",
    category: "Packaging design",
    dateLabel: "8 Jul 2025",
    sortDate: "2025-07-08",
    image: "/Products/PremPackagingProducts/ROLLABEL LABELS.png",
    alt: "Rollabel self-adhesive label roll",
    href: "/products/rollabel-labels",
  },
  {
    id: "retort-packaging",
    title: "Why Retort Packaging is Gaining Popularity Across Industries",
    excerpt:
      "A closer look at packaging formats designed around convenience and shelf life.",
    category: "Food packaging",
    dateLabel: "6 Jul 2025",
    sortDate: "2025-07-06",
    image: "/Products/PremPackagingProducts/RETORT PACKAGING.png",
    alt: "Retort packaging pouches",
    href: "/products/retort-packaging",
  },
  {
    id: "2-ply-corrugated-mailer",
    title:
      "Why 2 Ply Corrugated Mailer Bags Might Be Your Smartest Packaging Move Yet",
    excerpt:
      "Explore corrugated mailers as a practical packaging option for shipping.",
    category: "Corrugated packaging",
    dateLabel: "1 Jul 2025",
    sortDate: "2025-07-01",
    image: "/Products/PremPackagingProducts/2 PLY CORRUGATED MAILER BAGS.png",
    alt: "2 ply corrugated mailer bags",
    href: "/products/2-ply-corrugated-mailer-bags",
  },
  {
    id: "peel-and-seal-bags",
    title: "Seal the Deal: Why Peel and Seal Bags Are Changing Packaging",
    excerpt:
      "Convenient closure formats for e-commerce and retail packaging.",
    category: "Flexible packaging",
    dateLabel: "27 Jun 2025",
    sortDate: "2025-06-27",
    image: "/Products/PremPackagingProducts/PEEL AND SEAL BAGS.png",
    alt: "Peel and seal e-commerce mailer bag",
    href: "/products/peel-and-seal-bags",
  },
  {
    id: "void-tape-tampering",
    title: "Seal the Deal: How Void Tape Prevents Product Tampering",
    excerpt:
      "A look at tamper-evident packaging in logistics and distribution.",
    category: "Packaging design",
    dateLabel: "18 Jun 2025",
    sortDate: "2025-06-18",
    image: "/Products/PremPackagingProducts/VOID TAPE.png",
    alt: "Tamper-evident packaging and void tapes",
    href: "/products/packpro-tapes",
  },
  {
    id: "corrugated-structural-protection",
    title: "Vertical Integration in Corrugated Box Manufacturing",
    excerpt:
      "How automated board lines and rotary converting ensure consistent transit strength.",
    category: "Corrugated packaging",
    dateLabel: "10 Jun 2025",
    sortDate: "2025-06-10",
    image: "/Products/PremPackagingProducts/CORRUGATED BOXES.png",
    alt: "Corrugated shipping boxes",
    href: "/products/corrugated-boxes",
  },
  {
    id: "paper-mailer-sustainability",
    title: "Transitioning E-Commerce Dispatch to Recyclable Paper Mailers",
    excerpt:
      "Reducing single-use plastics in parcel delivery without sacrificing tear resistance.",
    category: "Corrugated packaging",
    dateLabel: "28 May 2025",
    sortDate: "2025-05-28",
    image: "/Products/PremPackagingProducts/PAPER MAILER BAGS.png",
    alt: "Paper mailer bags",
    href: "/products/paper-mailer-bags",
  },
  {
    id: "security-bags-logistics",
    title: "Tamper-Evident Security Bags for High-Value Distribution",
    excerpt:
      "Multi-layer co-extruded films and sequential tracking for secure logistics.",
    category: "Flexible packaging",
    dateLabel: "14 May 2025",
    sortDate: "2025-05-14",
    image: "/Products/PremPackagingProducts/SECURITY BAG.png",
    alt: "Security courier bags",
    href: "/products/security-bag",
  },
  {
    id: "cushion-bubble-mailers",
    title: "Protective Bubble Pouches for Fragile Retail Shipments",
    excerpt:
      "Lightweight air-cushioning solutions engineered to cut transit damage rates.",
    category: "Flexible packaging",
    dateLabel: "2 May 2025",
    sortDate: "2025-05-02",
    image: "/Products/PremPackagingProducts/BUBBLE POUCH.png",
    alt: "Bubble pouch protective packaging",
    href: "/products/bubble-pouch",
  },
  {
    id: "injection-moulding-oem",
    title: "High-Tonnage Injection Moulding for Consumer Durables",
    excerpt:
      "Scaling precision plastic components from 250T to 3000T presses for OEM partners.",
    category: "Manufacturing",
    dateLabel: "18 Apr 2025",
    sortDate: "2025-04-18",
    image: "/img/products/injection-line.webp",
    alt: "Injection moulding manufacturing line",
    href: "/injection-molding",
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
  {
    id: "aahar-hospitality-showcase",
    title: "Food-Grade Paper Cups, Plates & Sustainable Serving Formats",
    excerpt:
      "Hygienic food-contact paperboard packaging built for quick-service and hospitality.",
    category: "Food packaging",
    dateLabel: "21 Mar 2025",
    sortDate: "2025-03-21",
    image: "/Products/PremPackagingProducts/PAPER CUPS AND PLATES.png",
    alt: "Food-grade paper cups and plates",
    href: "/products/paper-cups-and-plates",
  },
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
