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
  title: "Atul Nayar â€” VP - Production | Prem Industries India Limited",
  description: "28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries.",
  alternates: { canonical: "/leadership/atul-nayar" },
  openGraph: {
    title: "Atul Nayar â€” VP - Production | Prem Industries India Limited",
    description: "28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries.",
    url: "/leadership/atul-nayar",
    type: "profile",
    images: [{ url: "/leadership/S_03.webp", alt: "Atul Nayar, VP - Production" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/atul-nayar"
        title={"Atul Nayar â€” VP - Production | Prem Industries India Limited"}
        description={"28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Atul Nayar", href: "/leadership/atul-nayar" },
        ]}
        image="/leadership/S_03.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Atul Nayar</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_03.webp" alt="Atul Nayar, VP - Production" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Atul Nayar</h1>
              <p className="lp-role">VP - Production</p>
              <div className="lp-meta-line"><span>Executive Leadership</span><span className="lp-meta-dot" aria-hidden="true">Â·</span><span>28 years of experience</span></div>
            <p className="lp-lead">Atul Nayar leads manufacturing operations as Vice President – Production at Prem Industries India Limited. With 28 years of hands-on leadership across injection moulding, precision sheet metal, and integrated plant operations, he oversees production execution, shop-floor reliability, and multi-unit operational scaling.</p>
            <p>Over nearly three decades spanning the plastics, automotive, and electrical industries, Atul has built deep expertise in lean manufacturing, production planning, quality management, and greenfield plant setup. His disciplined approach to process engineering and resource optimization has delivered a 25% reduction in supply chain costs while strengthening on-time delivery performance.</p>
            <p>Atul combines operational management credentials with specialized polymer engineering training, holding an MBA in Operations, a Post Graduate Diploma in Plastics Technology from CIPET, and a B.Sc. (PCM).</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>MBA (Operations)</li>
                <li>PG Dip. in Plastics Technology (CIPET)</li>
                <li>B.Sc. (PCM)</li>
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
