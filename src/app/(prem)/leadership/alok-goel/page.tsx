import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";
import { ArrowLeft } from "lucide-react";

import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/components/leadership/leader-profile.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-lp-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-lp-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Alok Goel Ã¢â‚¬â€ Director (Sales) & CEO | Prem Industries India Limited",
  description: "20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon & Flipkart (Walmart Group company).",
  alternates: { canonical: "/leadership/alok-goel" },
  openGraph: {
    title: "Alok Goel Ã¢â‚¬â€ Director (Sales) & CEO | Prem Industries India Limited",
    description: "20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon & Flipkart (Walmart Group company).",
    url: "/leadership/alok-goel",
    type: "profile",
    images: [{ url: "/leadership/S_02.webp", alt: "Alok Goel, Director (Sales) & CEO" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/alok-goel"
        title={"Alok Goel Ã¢â‚¬â€ Director (Sales) & CEO | Prem Industries India Limited"}
        description={"20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon & Flipkart (Walmart Group company)."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Alok Goel", href: "/leadership/alok-goel" },
        ]}
        image="/leadership/S_02.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Alok Goel</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_02.webp" alt="Alok Goel, Director (Sales) &amp; CEO" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Alok Goel</h1>
              <p className="lp-role">Director (Sales) &amp; CEO</p>
              <div className="lp-meta-line"><span>Board of Directors</span><span className="lp-meta-dot" aria-hidden="true">Ã‚Â·</span><span>20 years of industry experience</span></div>
            <p className="lp-lead">Alok Goel is Director (Sales) &amp; CEO at Prem Industries India Limited, with 20 years of industry experience uniting technical grounding with strategic sales, business development, marketing, and operational leadership. He leads commercial strategy and key enterprise partnerships across the company&apos;s packaging and industrial manufacturing verticals.</p>
            <p>A pioneer in scaling high-velocity e-commerce and retail packaging programs in India, Alok has driven over $100M in business value through flagship engagements with leading global marketplaces and retail ecosystemsâ€”including Amazon and Flipkart (Walmart Group company). His focus on customer-centric innovation and dependable fulfilment has helped establish Prem Industries as a preferred B2B supply partner.</p>
            <p>Alok holds a B.Tech in Computer Science (C.S), a PGDBM in Finance and Marketing from IMT Ghaziabad, and a Global MBA (GMBA) from Fairleigh Dickinson University (FDU), USA. He oversees commercial expansion, brand positioning, and enterprise client relationships.</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>B.Tech in Computer Science (C.S)</li>
                <li>PGDBM in Finance / Marketing (IMT GZB)</li>
                <li>GMBA - FDU, USA</li>
                </ul>
              </div>
              <div className="lp-return"><Link href="/leadership" className="lp-back-link"><ArrowLeft size={15} aria-hidden="true" /><span>Back to Leadership</span></Link></div>
            </div>
          </div>
        </div>

        <section className="lp-more" aria-labelledby="lp-more-heading">
          <div className="lp-shell">
            <div className="lp-more-head"><h2 id="lp-more-heading" className="lp-more-title">Leadership Team</h2><Link href="/leadership" className="lp-more-all">View all leadership</Link></div>
            <div className="lp-more-grid">
            <Link href="/leadership/vishal-goel" className="lp-peer">
              <div className="lp-peer-photo">
                <Image src="/leadership/img/S_01.webp" alt="Vishal Goel, Managing Director" fill sizes="(max-width: 639px) 50vw, 25vw" className="lp-portrait-img" />
              </div>
              <p className="lp-peer-name">Vishal Goel</p>
              <p className="lp-peer-role">Managing Director</p>
            </Link>
            <Link href="/leadership/atul-nayar" className="lp-peer">
              <div className="lp-peer-photo">
                <Image src="/leadership/img/S_03.webp" alt="Atul Nayar, VP - Production" fill sizes="(max-width: 639px) 50vw, 25vw" className="lp-portrait-img" />
              </div>
              <p className="lp-peer-name">Atul Nayar</p>
              <p className="lp-peer-role">VP - Production</p>
            </Link>
            <Link href="/leadership/harendra-pratap-singh" className="lp-peer">
              <div className="lp-peer-photo">
                <Image src="/leadership/img/S_04.webp" alt="Harendra Pratap Singh, VP - Technical &amp; Projects" fill sizes="(max-width: 639px) 50vw, 25vw" className="lp-portrait-img" />
              </div>
              <p className="lp-peer-name">Harendra Pratap Singh</p>
              <p className="lp-peer-role">VP - Technical &amp; Projects</p>
            </Link>
            <Link href="/leadership/shri-prakash-singh" className="lp-peer">
              <div className="lp-peer-photo">
                <Image src="/leadership/img/S_05.webp" alt="Shri Prakash Singh, GM - Production &amp; Maintenance" fill sizes="(max-width: 639px) 50vw, 25vw" className="lp-portrait-img" />
              </div>
              <p className="lp-peer-name">Shri Prakash Singh</p>
              <p className="lp-peer-role">GM - Production &amp; Maintenance</p>
            </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

