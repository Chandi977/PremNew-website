import Image from "next/image";
import Link from "next/link";

import { ArrowRightIcon } from "./ArrowRightIcon";
import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";
import "@/styles/components/home-sections.css";

export function DivisionCardsSection() {
  return (
    <section
      className="fn_cs_principles_modern pm-principles"
      aria-label="Business divisions"
    >
      <div className="container">
        <div className="inner">
          <div className="shape">
            <span className="shape1" />
            <span className="shape2" />
          </div>
          <ul className="fn_cs_miniboxes">
            <li><HomeColumnReveal delay={0}><div className="item"><div className="title_holder"><a href="https://prempackaging.com" target="_blank" rel="noopener noreferrer" className="pm-principle-link" aria-label="PACKAGING"><h3>PACKAGING</h3><p>Our packaging division manufactures corrugated boxes, rigid boxes, flexible laminates, and cartons. We provide customised packaging solutions that protect products, strengthen brands, and assure reliable delivery across food, pharmaceutical, household, and industrial sectors.</p><span className="icon"><ArrowRightIcon /></span></a></div><div className="number_holder">01</div></div></HomeColumnReveal></li>
            <li><HomeColumnReveal delay={0.14}><div className="item"><div className="title_holder"><Link href="/injection-molding" className="pm-principle-link" aria-label="INJECTION MOULDING"><h3>INJECTION MOULDING</h3><p>Our injection moulding division produces high-quality plastic components for consumer durables, appliances, and industrial assemblies. With capacity from 160 to 3000 tons, we deliver precise, repeatable, and scalable manufacturing for OEM customers.</p><span className="icon"><ArrowRightIcon /></span></Link></div><div className="number_holder">02</div></div></HomeColumnReveal></li>
            <li><HomeColumnReveal delay={0.28}><div className="item"><div className="title_holder"><Link href="/sheet-metal-components" className="pm-principle-link" aria-label="SHEET METAL"><h3>SHEET METAL</h3><p>Our sheet metal division offers precision fabrication, coil processing, pressing, welding, and component manufacturing. Supported by an in-house tool room, we produce accurate, durable metal components for automotive, appliance, and industrial applications.</p><span className="icon"><ArrowRightIcon /></span></Link></div><div className="number_holder">03</div></div></HomeColumnReveal></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="pm-section pm-about"
      aria-labelledby="about-title"
    >
      <div className="pm-shell">
        <div className="pm-about-grid">
          <div className="pm-about-content">
            <HomeTitleReveal>
              <h2 id="about-title" className="pm-about-heading">
                ABOUT PREM INDUSTRIES INDIA LIMITED
              </h2>
            </HomeTitleReveal>

            <HomeSubtitleReveal delay={0.08}>
              <div className="pm-about-copy">
                <p>We connect production planning, process control, quality systems, and dispatch support across sectors for dependable execution.</p>
                <p>Documented workflows, in-process monitoring, modern machinery, and structured quality checkpoints keep projects traceable and repeatable.</p>
                <p>Post-dispatch reviews sharpen quality, speed, and efficiency for repeat orders. Sustainability focuses on material efficiency, waste reduction, and practical eco-conscious development across packaging, plastics, and metal programs.</p>
              </div>
            </HomeSubtitleReveal>

            <HomeColumnReveal delay={0.14}>
              <div className="pm-stats" aria-label="Company at a glance">
                <div className="pm-stat"><span className="pm-stat-value">1977</span><span className="pm-stat-label">Established</span></div>
                <div className="pm-stat"><span className="pm-stat-value">4 Units</span><span className="pm-stat-label">Uttar Pradesh</span></div>
              </div>
            </HomeColumnReveal>
          </div>

          <HomeColumnReveal delay={0.18} className="pm-about-media">
            <div className="pm-about-media-inner">
              <Image
                src="/about/about.webp"
                alt="Prem Industries India Limited team in a corporate meeting"
                fill
                sizes="(max-width: 980px) 100vw, 55vw"
                className="pm-about-image"
              />
            </div>
          </HomeColumnReveal>
        </div>
      </div>
    </section>
  );
}
