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
  title: "Harendra Pratap Singh Ã¢â‚¬â€ VP - Technical & Projects | Prem Industries India Limited",
  description: "32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Had the privilege of managing diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication.",
  alternates: { canonical: "/leadership/harendra-pratap-singh" },
  openGraph: {
    title: "Harendra Pratap Singh Ã¢â‚¬â€ VP - Technical & Projects | Prem Industries India Limited",
    description: "32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Had the privilege of managing diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication.",
    url: "/leadership/harendra-pratap-singh",
    type: "profile",
    images: [{ url: "/leadership/S_04.webp", alt: "Harendra Pratap Singh, VP - Technical & Projects" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/harendra-pratap-singh"
        title={"Harendra Pratap Singh Ã¢â‚¬â€ VP - Technical & Projects | Prem Industries India Limited"}
        description={"32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Had the privilege of managing diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Harendra Pratap Singh", href: "/leadership/harendra-pratap-singh" },
        ]}
        image="/leadership/S_04.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Harendra Pratap Singh</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_04.webp" alt="Harendra Pratap Singh, VP - Technical &amp; Projects" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Harendra Pratap Singh</h1>
              <p className="lp-role">VP - Technical &amp; Projects</p>
              <div className="lp-meta-line"><span>Executive Leadership</span><span className="lp-meta-dot" aria-hidden="true">Ã‚Â·</span><span>32 years of expertise</span></div>
            <p className="lp-lead">Harendra Pratap Singh serves as Vice President â€“ Technical &amp; Projects at Prem Industries India Limited, bringing 32 years of specialized expertise in the flexible packaging industry. He leads technical engineering, capital projects, and advanced pouching technology initiatives across the company&apos;s flexible packaging operations.</p>
            <p>Throughout his international career, Harendra has managed diverse global engineering teams comprising 56 engineers across 14 countriesâ€”overseeing complex equipment installations, greenfield technical projects, and high-speed pouch manufacturing lines. His leadership bridges deep process engineering with clear cross-functional stakeholder alignment.</p>
            <p>Holding an M.Tech in Electrical and Electronics Engineering (EEE), Harendra drives technical capability building, machinery modernization, and execution discipline across Prem Industries&apos; flexible packaging projects.</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>M.Tech in Electrical and Electronics Engineering (EEE)</li>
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

