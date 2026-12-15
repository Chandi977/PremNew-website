import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/styles/components/pdf-info-page.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-pdf-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-pdf-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Prem Industries Future Expansion & Growth Plans | Prem Industries India Limited",
  description: "Prem Industries future expansion plans cover growth investment, capacity expansion and new manufacturing capabilities across packaging, sheet metal, injection moulding and steel processing. Our roadmap outlines long-term milestones for scaling production, entering new markets and strengthening our position as an industrial manufacturing company in India.",
  alternates: { canonical: "/future-roadmap" },
  openGraph: {
    type: "website",
    title: "Prem Industries Future Expansion & Growth Plans | Prem Industries India Limited",
    description: "Prem Industries future expansion plans cover growth investment, capacity expansion and new manufacturing capabilities across packaging, sheet metal, injection moulding and steel processing. Our roadmap outlines long-term milestones for scaling production, entering new markets and strengthening our position as an industrial manufacturing company in India.",
    url: "/future-roadmap",
    images: [{ url: "/about/vision.webp", alt: "Prem Industries India Limited" }],
    locale: "en_IN",
  },
};

export default function FutureRoadmapPage() {
  return (
    <>
      <SeoPageScripts
        route="/future-roadmap"
        title="Prem Industries Future Expansion & Growth Plans"
        description="Prem Industries future expansion plans cover growth investment, capacity expansion and new manufacturing capabilities across packaging, sheet metal, injection moulding and steel processing. Our roadmap outlines long-term milestones for scaling production, entering new markets and strengthening our position as an industrial manufacturing company in India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Future Roadmap", href: "/future-roadmap" },
        ]}
        image="/about/vision.webp"
      />
      <nav aria-label="Breadcrumb" className="future-roadmap-breadcrumb">
        <ol>
          <li className="future-roadmap-breadcrumb-item"><Link href="/">Home</Link><span className="future-roadmap-breadcrumb-sep" aria-hidden="true">/</span></li>
          <li className="future-roadmap-breadcrumb-item"><Link href="/about">About Us</Link><span className="future-roadmap-breadcrumb-sep" aria-hidden="true">/</span></li>
          <li className="future-roadmap-breadcrumb-item"><span aria-current="page">Future Roadmap</span></li>
        </ol>
      </nav>
      <article className={`pdf-info ${rubik.variable} ${openSans.variable}`}>
        <header className="pdf-info-hero">
          <Image src="/about/vision.webp" alt="Prem Industries India Limited" fill priority sizes="100vw" className="pdf-info-hero-image" />
          <div className="pdf-info-hero-inner">
            <div className="site-shell-tight pdf-info-shell pdf-info-hero-shell">
              <div className="pdf-info-hero-panel">
                <h1>Prem Industries Future Expansion &amp; Growth Plans</h1>
                <p>Prem Industries future expansion plans cover growth investment, capacity expansion and new manufacturing capabilities across packaging, sheet metal, injection moulding and steel processing. Our roadmap outlines long-term milestones for scaling production, entering new markets and strengthening our position as an industrial manufacturing company in India.</p>
              </div>
            </div>
          </div>
        </header>

        <section className="pdf-info-section pdf-info-timeline-section site-section" data-tone="light" aria-labelledby="future-expansion">
          <div className="site-shell-tight pdf-info-shell">
            <div className="pdf-info-section-head"><h2 id="future-expansion">Documented expansion priorities</h2></div>
            <ol className="pdf-info-timeline">
              <li><span className="pdf-info-timeline-date">2023-2024</span><p>Sheet Metal Investment (175 cr.): 2023-2024</p></li>
              <li><span className="pdf-info-timeline-date">2023-2024</span><p>Retailing Business for metal: 2023-2024</p></li>
              <li><span className="pdf-info-timeline-date">2024-2027</span><p>Plastic Injection Moulding (200 cr.): 2024-2027</p></li>
            </ol>
          </div>
        </section>

        <section className="pdf-info-section pdf-info-rows-section site-section" data-tone="light" aria-labelledby="future-focus">
          <div className="site-shell-tight pdf-info-shell">
            <div className="pdf-info-section-head"><h2 id="future-focus">Where the plan is heading</h2></div>
            <ol className="pdf-info-rows">
              <li><span>Expansion Initiatives: Broadening market reach and global presence.</span></li>
              <li><span>Technological Advancements: Embracing cutting-edge innovations for enhanced efficiency.</span></li>
              <li><span>Sustainability Focus: Strengthening eco-friendly practices and materials.</span></li>
              <li><span>New Product Development: Introducing innovative packaging solutions.</span></li>
              <li><span>Partnership and Collaboration: Forming strategic alliances for mutual growth.</span></li>
            </ol>
          </div>
        </section>
      </article>
    </>
  );
}

