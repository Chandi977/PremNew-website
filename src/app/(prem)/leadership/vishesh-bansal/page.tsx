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
  title: "Vishesh Bansal â€” Asst. Director QC/QA | Prem Industries India Limited",
  description: "15+ years of Paper packaging operations, Quality, Management Systems, Business Excellence, TPM, Product Development, Value Engineering, Lean Manufacturing, Analytics and Change Management.",
  alternates: { canonical: "/leadership/vishesh-bansal" },
  openGraph: {
    title: "Vishesh Bansal â€” Asst. Director QC/QA | Prem Industries India Limited",
    description: "15+ years of Paper packaging operations, Quality, Management Systems, Business Excellence, TPM, Product Development, Value Engineering, Lean Manufacturing, Analytics and Change Management.",
    url: "/leadership/vishesh-bansal",
    type: "profile",
    images: [{ url: "/leadership/S_07.webp", alt: "Vishesh Bansal, Asst. Director QC/QA" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/vishesh-bansal"
        title={"Vishesh Bansal â€” Asst. Director QC/QA | Prem Industries India Limited"}
        description={"15+ years of Paper packaging operations, Quality, Management Systems, Business Excellence, TPM, Product Development, Value Engineering, Lean Manufacturing, Analytics and Change Management."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Vishesh Bansal", href: "/leadership/vishesh-bansal" },
        ]}
        image="/leadership/S_07.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Vishesh Bansal</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_07.webp" alt="Vishesh Bansal, Asst. Director QC/QA" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Vishesh Bansal</h1>
              <p className="lp-role">Asst. Director QC/QA</p>
              <div className="lp-meta-line"><span>Senior Management</span><span className="lp-meta-dot" aria-hidden="true">Â·</span><span>15+ years of experience</span></div>
            <p className="lp-lead">Vishesh Bansal serves as Assistant Director – QC/QA at Prem Industries India Limited, with over 15 years of comprehensive experience across paper packaging operations, quality assurance, management systems, and business excellence.</p>
            <p>His mandate spans Total Productive Maintenance (TPM), value engineering, product development, lean manufacturing, and data-driven operational analytics. Through structured change management and rigorous quality frameworks, he continuously elevates process consistency and customer satisfaction across paper and corrugated packaging lines.</p>
            <p>Vishesh holds a PGDM in General Management (GM) and is a Certified Lean Six Sigma Green Belt, combining systematic analytical rigor with practical manufacturing leadership.</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>PGDM in General Management (GM)</li>
                <li>Certified Lean Six Sigma Green Belt</li>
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
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
