"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Rubik, Open_Sans } from "next/font/google";

import "@/styles/components/quality-page.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-sans",
  display: "swap",
});

const CERTIFICATIONS = [
  {
    title: "ISO 14001:2015",
    sub: "Environmental management systems",
    desc: "Certificate of registration for environmental management systems and responsible manufacturing operations across Prem Industries India Limited.",
    img: "/injectionmolding/injectionCertificate1.webp",
    kind: "certification",
  },
  {
    title: "ISO 22000:2018",
    sub: "Food safety management systems",
    desc: "INTERCERT certificate of registration for food safety management systems applicable to flexible and food-grade packaging manufacturing.",
    img: "/injectionmolding/injectionCertificate2.webp",
    kind: "certification",
  },
  {
    title: "ISO 9001:2015",
    sub: "Quality management systems",
    desc: "Certificate of registration for quality management systems, supporting consistent processes, traceable workflows and customer requirements.",
    img: "/injectionmolding/injectionCertificate3.webp",
    kind: "certification",
  },
  {
    title: "BRCGS Packaging",
    sub: "Certificate of registration",
    desc: "Intertek certificate of registration for the Global Standard for Packaging Materials, supporting hygiene, safety and quality compliance.",
    img: "/injectionmolding/injectionCertificate4.webp",
    kind: "certification",
  },
  {
    title: "EPR Registration",
    sub: "Extended Producer Responsibility (UPPCB)",
    desc: "Registration Certificate for Producer (Regn. No. PR-28-UTT-03-AAMCP3572F-23) issued by the Uttar Pradesh Pollution Control Board under Rule 13(2) of the Plastic Waste Management Rules, 2016.",
    img: "/certificate/EPR-1.webp",
    pdf: "/certificate/EPR.pdf",
    kind: "certification",
  },
];

const AWARDS = [
  {
    title: "Symphony Quality Excellence Award",
    sub: "Sym-Bandh · Ahmedabad (2024)",
    desc: "Honoured by Symphony with the Quality Excellence Award on 23 August 2024 in recognition of dedication, quality performance and manufacturing contribution.",
    img: "/awards/1.webp",
    kind: "award",
  },
  {
    title: "Haier Strategic Partner",
    sub: "Haier North Industrial Park (2022)",
    desc: "Recognised by Haier North Industrial Park as a Strategic Partner at the Haier Annual Business Partners Meet 2022.",
    img: "/awards/2.webp",
    kind: "award",
  },
  {
    title: "Veeta Day Certificate of Appreciation",
    sub: "Highly Commendable Vendor (2023–2024)",
    desc: "Awarded by Veeta Day in recognition of consistent quality supplies and reliable service support for operations.",
    img: "/awards/3.webp",
    kind: "award",
  },
  {
    title: "Grofers Annual Vendor Meet",
    sub: "Distinguished Partnership (2019)",
    desc: "Presented at the Grofers Annual Vendor Meet 2019 in appreciation of reliable and distinguished supply partnership.",
    img: "/awards/4.webp",
    kind: "award",
  },
  {
    title: "I.A.M.A. Membership Certificate",
    sub: "Industrial Area Manufacturers' Association",
    desc: "Recognised member of the Industrial Area Manufacturers' Association (Regd.), Bulandshahr Road Industrial Area, Ghaziabad.",
    img: "/awards/5.webp",
    kind: "award",
  },
  {
    title: "Good Morning Certificate of Appreciation",
    sub: "Highly Commendable Vendor (2023–2024)",
    desc: "Presented by Good Morning in recognition of outstanding support, consistent quality supplies and services.",
    img: "/awards/6.webp",
    kind: "award",
  },
];

const FEATURED_CARDS = [
  {
    label: "QUALITY & ASSURANCE",
    title: "Quality systems, testing and process control.",
    description:
      "Explore our quality assurance standards, in-house laboratory testing and documented inspection controls.",
    href: "/quality",
    img: "/quality/hero-inspection.webp",
    alt: "Prem quality-control laboratory",
  },
  {
    label: "INFRASTRUCTURE",
    title: "Manufacturing capabilities built for repeatable quality.",
    description:
      "Explore the facilities, machinery and manufacturing systems that support industrial production.",
    href: "/infrastructure",
    img: "/sheetmetal/press-new.webp",
    alt: "Sheet metal manufacturing photograph",
  },
  {
    label: "OUR CLIENTS",
    title: "Long-term partnerships with leading brands.",
    description:
      "Discover the OEMs, consumer brands and industrial leaders we supply across India.",
    href: "/clients",
    img: "/about/office-.webp",
    alt: "Collaborative design team imagery from the company catalogue",
  },
];

export default function AwardsPage({
  heroImage = "/awards/hero.png",
  heroImageAlt = "Prem Industries Awards and Recognition",
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/infrastructure" },
    { label: "Awards & Certifications", href: "/awards" },
  ],
}) {
  const [selectedAward, setSelectedAward] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedAward) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedAward]);

  const handleOpenAward = (award, event) => {
    openerRef.current = event.currentTarget;
    setSelectedAward(award);
  };

  const handleCloseAward = () => {
    setSelectedAward(null);
    openerRef.current?.focus();
  };

  return (
    <article
      id="awards-page"
      className={`quality-page ${rubik.variable} ${openSans.variable}`}
    >
      <section className="q-hero">
        <div className="q-hero-bg">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/awards/hero-mobile.webp"
            />
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="100vw"
            />
          </picture>
        </div>
        <div className="q-shell q-hero-inner">
          <h1>Awards &amp; Certifications</h1>
          <p>
            Client honours, industry recognitions and certified quality,
            environmental, food safety and EPR compliance credentials.
          </p>
          <div className="q-hero-actions">
            <a className="q-button" href="#awards-list">
              Explore our awards
            </a>
            <a className="q-round-link" href="#certifications">
              <span className="q-circle" aria-hidden="true">
                ↓
              </span>{" "}
              CERTIFICATIONS
            </a>
          </div>
        </div>
        <nav className="q-crumb q-shell" aria-label="Breadcrumb">
          {breadcrumbs.map((item, idx) => (
            <span key={`${item.href}-${idx}`}>
              {idx > 0 && <span className="q-crumb-sep">/</span>}
              {idx === breadcrumbs.length - 1 ? (
                <span>{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </span>
          ))}
        </nav>
      </section>

      <section className="q-awards q-section" id="awards-list">
        <div className="q-shell">
          <div className="q-cert-head">
            <h2>Recognised by leading OEMs &amp; partners.</h2>
            <p>
              Awards and certificates of appreciation reflecting our commitment
              to quality, delivery reliability and long-term client
              collaboration.
            </p>
          </div>
          <div className="q-awards-grid">
            {AWARDS.map((award) => (
              <button
                key={award.img}
                className="q-award-card"
                type="button"
                aria-label={`View details of ${award.title}`}
                onClick={(event) => handleOpenAward(award, event)}
              >
                <div className="q-award-img-wrap">
                  <Image
                    src={award.img}
                    alt={award.title}
                    fill
                    sizes="(max-width: 650px) 92vw, (max-width: 1040px) 46vw, 360px"
                  />
                </div>
                <strong>{award.title}</strong>
                <span className="q-subtitle">{award.sub}</span>
                <span className="q-view">
                  View details <span>→</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="q-certifications q-section" id="certifications">
        <div className="q-shell">
          <div className="q-cert-head">
            <h2>Certifications</h2>
            <p>
              Selected quality, environmental, food safety and packaging
              compliance marks published in our corporate profile.
            </p>
          </div>
          <div className="q-cert-grid">
            {CERTIFICATIONS.map((cert) => (
              <button
                key={cert.title}
                className="q-cert-item"
                type="button"
                aria-label={`View details of ${cert.title}`}
                onClick={(event) => handleOpenAward(cert, event)}
              >
                <div className="q-cert-img-wrap">
                  <Image
                    src={cert.img}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 650px) 42vw, 180px"
                  />
                </div>
                <strong>{cert.title}</strong>
                <span className="q-subtitle">{cert.sub}</span>
                <span className="q-view">
                  View details <span>→</span>
                </span>
              </button>
            ))}
          </div>
          <div className="q-cert-foot">
            <p>
              Published credential marks are shown here. Current certificate
              validity, issuing body and applicable facility or product scope
              should be confirmed with Prem.
            </p>
            <Link className="q-text-link" href="/contact">
              Request certification documents →
            </Link>
          </div>
        </div>
      </section>

      <section className="q-featured q-section">
        <div className="q-shell">
          <h2>Featured</h2>
          <div className="q-featured-grid">
            {FEATURED_CARDS.map((card) => (
              <article key={card.label} className="q-feature">
                <Link className="q-feature-visual" href={card.href}>
                  <Image
                    src={card.img}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 650px) 100vw, 33vw"
                  />
                  <span className="q-feature-label">{card.label}</span>
                </Link>
                <div className="q-by">
                  By <Link href="/">Prem Industries India Limited</Link>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <Link className="q-button" href={card.href}>
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="q-dialog"
        aria-labelledby="award-title"
        onClose={handleCloseAward}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            handleCloseAward();
          }
        }}
      >
        <div className="q-dialog-head">
          <span>
            {selectedAward?.kind === "certification"
              ? "Certification details"
              : "Award & recognition details"}
          </span>
          <button
            className="q-dialog-close"
            type="button"
            aria-label="Close details"
            onClick={handleCloseAward}
          >
            ×
          </button>
        </div>
        {selectedAward && (
          <div className="q-dialog-content">
            <div
              className={
                selectedAward.kind === "certification"
                  ? "q-dialog-img-wrap"
                  : "q-dialog-img-wrap q-dialog-img-wrap--award"
              }
            >
              <Image
                src={selectedAward.img}
                alt={selectedAward.title}
                fill
                sizes="(max-width: 650px) 88vw, 440px"
              />
            </div>
            <h2 id="award-title">{selectedAward.title}</h2>
            <h3>{selectedAward.sub}</h3>
            <p>{selectedAward.desc}</p>
            {selectedAward.kind === "certification" && (
              <p>
                The company profile lists this mark. The original certificate,
                current validity and scope must be checked before supplier
                approval.
              </p>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "23px" }}>
              <Link
                className="q-button"
                style={{ marginTop: 0 }}
                href="/contact"
                onClick={handleCloseAward}
              >
                {selectedAward.kind === "certification"
                  ? "Request documentation →"
                  : "Get in touch →"}
              </Link>
              {selectedAward.pdf && (
                <a
                  className="q-button"
                  style={{ marginTop: 0, background: "#d4141a" }}
                  href={selectedAward.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate PDF ↗
                </a>
              )}
            </div>
            {selectedAward.kind === "certification" && (
              <small>
                Mark reproduced from the supplied company profile; no
                certificate has been generated or substituted.
              </small>
            )}
          </div>
        )}
      </dialog>
    </article>
  );
}

