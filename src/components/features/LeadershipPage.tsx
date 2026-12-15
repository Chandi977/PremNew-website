"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Open_Sans, Rubik } from "next/font/google";

import { AboutSectionReveal, FirstFoldHero } from "@/components/sections/AboutFirstFold";
import "@/styles/components/leadership.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-ld-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-ld-sans", display: "swap" });

export default function LeadershipPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return;
    const syncNavHeight = () => {
      const desktopHeader = document.querySelector<HTMLElement>(".industify_fn_header");
      const mobileHeader = document.querySelector<HTMLElement>(".industify_fn_mobilemenu_wrap");
      const desktopHeight = desktopHeader ? Math.round(desktopHeader.getBoundingClientRect().height) : 0;
      const mobileHeight = mobileHeader ? Math.round(mobileHeader.getBoundingClientRect().height) : 0;
      pageEl.style.setProperty("--ld-nav-height", `${desktopHeight > 0 ? desktopHeight : mobileHeight > 0 ? mobileHeight : 94}px`);
    };
    syncNavHeight();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncNavHeight) : null;
    const desktopHeader = document.querySelector(".industify_fn_header");
    const mobileHeader = document.querySelector(".industify_fn_mobilemenu_wrap");
    if (observer) {
      if (desktopHeader) observer.observe(desktopHeader);
      if (mobileHeader) observer.observe(mobileHeader);
    }
    window.addEventListener("resize", syncNavHeight, { passive: true });
    return () => { observer?.disconnect(); window.removeEventListener("resize", syncNavHeight); };
  }, []);

  return (
    <article ref={pageRef} className={`leadership-page ${rubik.variable} ${openSans.variable}`}>
      <FirstFoldHero as="header" className="ld-hero" defaultOffset={94}>
        <div className="ld-hero-bg" aria-hidden="true"><Image src="/unit/Unit4.webp" alt="" fill priority sizes="100vw" /></div>
        <div className="ld-hero-shell"><div className="ld-hero-inner">
          <h1>Leadership</h1>
          <p className="ld-hero-lede">Experienced leadership driving Prem Industries India Limited across packaging, injection moulding, and precision sheet metal manufacturing.</p>
        </div></div>
        <nav aria-label="Breadcrumb" className="ld-breadcrumb"><ol>
          <li className="ld-breadcrumb-item"><Link href="/">Home</Link><span className="ld-breadcrumb-sep" aria-hidden="true">&gt;</span></li>
          <li className="ld-breadcrumb-item"><Link href="/about">About Us</Link><span className="ld-breadcrumb-sep" aria-hidden="true">&gt;</span></li>
          <li className="ld-breadcrumb-item"><span aria-current="page">Leadership</span></li>
        </ol></nav>
      </FirstFoldHero>
      <main className="ld-bands">
        <section
          className="ld-band"
          style={{ zIndex: 1 }}
          aria-labelledby="leader-vishal-goel"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_01.webp"
              alt="Vishal Goel, Managing Director"
              fill
              sizes="100vw"
              priority
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Vishal Goel</p>
                <p className="ld-mobile-role">Managing Director</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-vishal-goel" className="ld-band-name">Vishal Goel</h3>
                      <p className="ld-band-role">Managing Director</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> B.Tech in Mechanical Engineering (M.E) Â· MBA (Finance)</p>
                    <Link href="/leadership/vishal-goel" className="ld-pill-btn" aria-label="Read biography of Vishal Goel">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band ld-band--reverse"
          style={{ zIndex: 2 }}
          aria-labelledby="leader-alok-goel"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_02.webp"
              alt="Alok Goel, Director (Sales) &amp; CEO"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Alok Goel</p>
                <p className="ld-mobile-role">Director (Sales) &amp; CEO</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-alok-goel" className="ld-band-name">Alok Goel</h3>
                      <p className="ld-band-role">Director (Sales) &amp; CEO</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon &amp; Flipkart (Walmart Group company).</p>
                    <p className="ld-band-edu"><strong>Education:</strong> B.Tech in Computer Science (C.S) Â· PGDBM in Finance / Marketing (IMT GZB) Â· GMBA - FDU, USA</p>
                    <Link href="/leadership/alok-goel" className="ld-pill-btn" aria-label="Read biography of Alok Goel">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band"
          style={{ zIndex: 3 }}
          aria-labelledby="leader-atul-nayar"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_03.webp"
              alt="Atul Nayar, VP - Production"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Atul Nayar</p>
                <p className="ld-mobile-role">VP - Production</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-atul-nayar" className="ld-band-name">Atul Nayar</h3>
                      <p className="ld-band-role">VP - Production</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> MBA (Operations) Â· PG Dip. in Plastics Technology (CIPET) Â· B.Sc. (PCM)</p>
                    <Link href="/leadership/atul-nayar" className="ld-pill-btn" aria-label="Read biography of Atul Nayar">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band ld-band--reverse"
          style={{ zIndex: 4 }}
          aria-labelledby="leader-harendra-pratap-singh"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_04.webp"
              alt="Harendra Pratap Singh, VP - Technical &amp; Projects"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Harendra Pratap Singh</p>
                <p className="ld-mobile-role">VP - Technical &amp; Projects</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-harendra-pratap-singh" className="ld-band-name">Harendra Pratap Singh</h3>
                      <p className="ld-band-role">VP - Technical &amp; Projects</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Had the privilege of managing diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> M.Tech in Electrical and Electronics Engineering (EEE)</p>
                    <Link href="/leadership/harendra-pratap-singh" className="ld-pill-btn" aria-label="Read biography of Harendra Pratap Singh">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band"
          style={{ zIndex: 5 }}
          aria-labelledby="leader-shri-prakash-singh"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_05.webp"
              alt="Shri Prakash Singh, GM - Production &amp; Maintenance"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Shri Prakash Singh</p>
                <p className="ld-mobile-role">GM - Production &amp; Maintenance</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-shri-prakash-singh" className="ld-band-name">Shri Prakash Singh</h3>
                      <p className="ld-band-role">GM - Production &amp; Maintenance</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">A seasoned professional with 34 years of experience in flexible packaging, specializing in bag and pouch manufacturing, process optimization, quality control, and plant management.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> Diploma in Mechanical Engineering Â· B.Sc. (PCM)</p>
                    <Link href="/leadership/shri-prakash-singh" className="ld-pill-btn" aria-label="Read biography of Shri Prakash Singh">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band ld-band--reverse"
          style={{ zIndex: 6 }}
          aria-labelledby="leader-kapil-kushwaha"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_06.webp"
              alt="Kapil Kushwaha, GM - R&amp;D"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Kapil Kushwaha</p>
                <p className="ld-mobile-role">GM - R&amp;D</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-kapil-kushwaha" className="ld-band-name">Kapil Kushwaha</h3>
                      <p className="ld-band-role">GM - R&amp;D</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">Packaging R&amp;D professional with a background of 16+ years in packaging development and quality management. Develops packaging that balances functionality, design, and quality while reducing environmental impact.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> MBA (Finance)</p>
                    <Link href="/leadership/kapil-kushwaha" className="ld-pill-btn" aria-label="Read biography of Kapil Kushwaha">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band"
          style={{ zIndex: 7 }}
          aria-labelledby="leader-vishesh-bansal"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_07.webp"
              alt="Vishesh Bansal, Asst. Director QC/QA"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Vishesh Bansal</p>
                <p className="ld-mobile-role">Asst. Director QC/QA</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-vishesh-bansal" className="ld-band-name">Vishesh Bansal</h3>
                      <p className="ld-band-role">Asst. Director QC/QA</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">15+ years of Paper packaging operations, Quality, Management Systems, Business Excellence, TPM, Product Development, Value Engineering, Lean Manufacturing, Analytics and Change Management.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> PGDM in General Management (GM) Â· Certified Lean Six Sigma Green Belt</p>
                    <Link href="/leadership/vishesh-bansal" className="ld-pill-btn" aria-label="Read biography of Vishesh Bansal">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="ld-band ld-band--reverse"
          style={{ zIndex: 8 }}
          aria-labelledby="leader-anil-kumar-singh"
        >
          <div className="ld-band-bg">
            <Image
              src="/leadership/S_08.webp"
              alt="Anil Kumar Singh, GM - Quality Assurance"
              fill
              sizes="100vw"
              className="ld-band-bg-img"
            />
            <div className="ld-mobile-identity" aria-hidden="true">
              <div className="ld-mobile-identity-inner">
                <p className="ld-mobile-name">Anil Kumar Singh</p>
                <p className="ld-mobile-role">GM - Quality Assurance</p>
                <span className="ld-mobile-divider" />
              </div>
            </div>
          </div>
          <div className="ld-band-full">
            <AboutSectionReveal>
              <div className="ld-band-inner">
                <div className="ld-band-card-col">
                  <div className="ld-band-card">
                    <div className="ld-card-header">
                      <h3 id="leader-anil-kumar-singh" className="ld-band-name">Anil Kumar Singh</h3>
                      <p className="ld-band-role">GM - Quality Assurance</p>
                      <span className="ld-band-divider" aria-hidden="true" />
                    </div>
                    <p className="ld-band-bio">30 years of experience in the printing and packaging industry. Taking care of all certifications and customer audits along with lab testing. Lean Six Sigma Black Belt trained from ASQ. ISO 9001 &amp; BRC systems implementation with AA grade. Significant exposure of implementing lean &amp; kaizen projects.</p>
                    <p className="ld-band-edu"><strong>Education:</strong> PGDM in Customer Relationship Management (CRM)</p>
                    <Link href="/leadership/anil-kumar-singh" className="ld-pill-btn" aria-label="Read biography of Anil Kumar Singh">
                      Read More<span className="ld-pill-arrow" aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>
      </main>
    </article>
  );
}

