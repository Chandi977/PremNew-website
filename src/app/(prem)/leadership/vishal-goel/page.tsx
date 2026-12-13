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
  title: "Vishal Goel Ã¢â‚¬â€ Managing Director | Prem Industries India Limited",
  description: "A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion.",
  alternates: { canonical: "/leadership/vishal-goel" },
  openGraph: {
    title: "Vishal Goel Ã¢â‚¬â€ Managing Director | Prem Industries India Limited",
    description: "A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion.",
    url: "/leadership/vishal-goel",
    type: "profile",
    images: [{ url: "/leadership/S_01.webp", alt: "Vishal Goel, Managing Director" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/vishal-goel"
        title={"Vishal Goel Ã¢â‚¬â€ Managing Director | Prem Industries India Limited"}
        description={"A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Vishal Goel", href: "/leadership/vishal-goel" },
        ]}
        image="/leadership/S_01.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Vishal Goel</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_01.webp" alt="Vishal Goel, Managing Director" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Vishal Goel</h1>
              <p className="lp-role">Managing Director</p>
              <div className="lp-meta-line"><span>Board of Directors</span><span className="lp-meta-dot" aria-hidden="true">Ã‚Â·</span><span>24 years of experience</span></div>
            <p className="lp-lead">Vishal Goel serves as Managing Director of Prem Industries India Limited, bringing 24 years of strategic leadership across supply chain management, business transformation, and enterprise value creation. Under his stewardship, the company has strengthened its multi-division manufacturing footprint across packaging, injection moulding, sheet metal, and steel processing.</p>
            <p>Throughout his career, he has focused on aligning operational efficiency with disciplined financial performanceâ€”scaling manufacturing infrastructure while maintaining rigorous delivery and quality standards for leading Indian and multinational enterprise clients. His strategic direction has been instrumental in achieving over $50M in export market value and expanding Prem Industries&apos; global commercial reach.</p>
            <p>Combining engineering fundamentals with financial acumen, Vishal holds a B.Tech in Mechanical Engineering (M.E) and an MBA in Finance. He continues to guide the company&apos;s long-term capital investments, sustainability initiatives, and international growth roadmap.</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>B.Tech in Mechanical Engineering (M.E)</li>
                <li>MBA (Finance)</li>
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
            <Link href="/leadership/alok-goel" className="lp-peer">
              <div className="lp-peer-photo">
                <Image src="/leadership/img/S_02.webp" alt="Alok Goel, Director (Sales) &amp; CEO" fill sizes="(max-width: 639px) 50vw, 25vw" className="lp-portrait-img" />
              </div>
              <p className="lp-peer-name">Alok Goel</p>
              <p className="lp-peer-role">Director (Sales) &amp; CEO</p>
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

