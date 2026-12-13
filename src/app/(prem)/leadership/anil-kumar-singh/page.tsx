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
  title: "Anil Kumar Singh â€” GM - Quality Assurance | Prem Industries India Limited",
  description: "30 years of experience in the printing and packaging industry. Taking care of all certifications and customer audits along with lab testing. Lean Six Sigma Black Belt trained from ASQ. ISO 9001 & BRC systems implementation with AA grade. Significant exposure of implementing lean & kaizen projects.",
  alternates: { canonical: "/leadership/anil-kumar-singh" },
  openGraph: {
    title: "Anil Kumar Singh â€” GM - Quality Assurance | Prem Industries India Limited",
    description: "30 years of experience in the printing and packaging industry. Taking care of all certifications and customer audits along with lab testing. Lean Six Sigma Black Belt trained from ASQ. ISO 9001 & BRC systems implementation with AA grade. Significant exposure of implementing lean & kaizen projects.",
    url: "/leadership/anil-kumar-singh",
    type: "profile",
    images: [{ url: "/leadership/S_08.webp", alt: "Anil Kumar Singh, GM - Quality Assurance" }],
  },
};

export default function LeaderBiographyPage() {
  return (
    <>
      <SeoPageScripts
        route="/leadership/anil-kumar-singh"
        title={"Anil Kumar Singh â€” GM - Quality Assurance | Prem Industries India Limited"}
        description={"30 years of experience in the printing and packaging industry. Taking care of all certifications and customer audits along with lab testing. Lean Six Sigma Black Belt trained from ASQ. ISO 9001 & BRC systems implementation with AA grade. Significant exposure of implementing lean & kaizen projects."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Anil Kumar Singh", href: "/leadership/anil-kumar-singh" },
        ]}
        image="/leadership/S_08.webp"
      />
      <article className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}>
        <div className="lp-shell">
          <nav aria-label="Breadcrumb" className="lp-breadcrumb">
            <ol>
              <li className="lp-breadcrumb-item"><Link href="/">Home</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/about">About Us</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><Link href="/leadership">Leadership</Link><span className="lp-breadcrumb-sep" aria-hidden="true">/</span></li>
              <li className="lp-breadcrumb-item"><span aria-current="page">Anil Kumar Singh</span></li>
            </ol>
          </nav>

          <div className="lp-header">
            <div className="lp-portrait-col">
              <div className="lp-portrait-frame">
                <Image src="/leadership/img/S_08.webp" alt="Anil Kumar Singh, GM - Quality Assurance" fill priority sizes="(max-width: 900px) 100vw, 420px" className="lp-portrait-img" />
              </div>
            </div>
            <div className="lp-intro-col">
              <h1 className="lp-name">Anil Kumar Singh</h1>
              <p className="lp-role">GM - Quality Assurance</p>
              <div className="lp-meta-line"><span>Senior Management</span><span className="lp-meta-dot" aria-hidden="true">Â·</span><span>30 years of experience</span></div>
            <p className="lp-lead">Anil Kumar Singh leads enterprise quality governance as General Manager – Quality Assurance at Prem Industries India Limited, drawing on 30 years of experience in the printing and packaging industry. He oversees quality assurance systems, laboratory testing protocols, regulatory certifications, and enterprise customer audits.</p>
            <p>Trained as a Lean Six Sigma Black Belt from ASQ, Anil has successfully led ISO 9001 and BRC management system implementations achieving AA grade certification. He brings extensive hands-on experience driving lean manufacturing and kaizen improvement projects that strengthen zero-defect discipline across production units.</p>
            <p>Anil holds a PGDM in Customer Relationship Management (CRM), reinforcing his commitment to aligning internal quality standards directly with client audit expectations and long-term brand trust.</p>
              <div className="lp-credentials">
                <h2 className="lp-credentials-title">Education</h2>
                <ul className="lp-credentials-list">
                <li>PGDM in Customer Relationship Management (CRM)</li>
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
