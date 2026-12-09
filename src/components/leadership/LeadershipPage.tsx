"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Open_Sans, Rubik } from "next/font/google";

import { AboutSectionReveal, FirstFoldHero } from "@/components/about/AboutFirstFold";

import "./leadership.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ld-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ld-sans",
  display: "swap",
});

interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  groupLabel: string;
  experienceBadge: string;
  experience: string;
  education: string[];
  image: string;
  subjectSide: "left" | "right";
}

const LEADERS: LeaderProfile[] = [
  {
    id: "vishal-goel",
    name: "Vishal Goel",
    role: "Managing Director",
    groupLabel: "Board of Directors",
    experienceBadge: "24 years of experience",
    experience:
      "A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion.",
    education: ["B.Tech in Mechanical Engineering (M.E)"],
    image: "/leadership/01-vishal-goel-left.png",
    subjectSide: "left",
  },
  {
    id: "alok-goel",
    name: "Alok Goel",
    role: "Director & CEO - Sales",
    groupLabel: "Board of Directors",
    experienceBadge: "20 years of industry experience",
    experience:
      "20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon & Reliance Group.",
    education: [
      "B.Tech in Computer Science (C.S)",
      "PGDBM in Finance / Marketing (IMT GZB)",
      "GMBA - FDU, USA",
    ],
    image: "/leadership/02-alok-goel-right.png",
    subjectSide: "right",
  },
  {
    id: "atul-nayyar",
    name: "Atul Nayyar",
    role: "VP - Production",
    groupLabel: "Executive Leadership",
    experienceBadge: "28 years of experience",
    experience:
      "28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries.",
    education: [
      "MBA (Operations)",
      "PG Dip. in Plastics Technology (CIPET)",
      "B.Sc. (PCM)",
    ],
    image: "/leadership/03-atul-nayyar-left.png",
    subjectSide: "left",
  },
  {
    id: "harendra-pratap-singh",
    name: "Harendra Pratap Singh",
    role: "VP - Technical & Projects",
    groupLabel: "Executive Leadership",
    experienceBadge: "32 years of expertise",
    experience:
      "32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Managed diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication.",
    education: ["B.Tech in Electrical and Electronics Engineering (EEE)"],
    image: "/leadership/04-harendra-pratap-singh-right.png",
    subjectSide: "right",
  },
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
];

export default function LeadershipPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const selectedLeader =
    selectedIndex !== null ? LEADERS[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  const openLeader = (
    index: number,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    openerRef.current = event.currentTarget;
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedIndex(null);
    openerRef.current?.focus();
  };

  const stepLeader = (delta: number) => {
    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + LEADERS.length) % LEADERS.length;
    });
  };

  return (
    <article
      className={`leadership-page ${rubik.variable} ${openSans.variable}`}
    >
      <FirstFoldHero as="header" className="ld-hero" defaultOffset={94}>
        <div className="ld-hero-bg" aria-hidden="true">
          <Image src="/unit/Unit4.png" alt="" fill priority sizes="100vw" />
        </div>
        <div className="ld-hero-scrim" aria-hidden="true" />
        <div className="ld-hero-shell">
          <div className="ld-hero-inner">
            <h1>Leadership</h1>
            <p className="ld-hero-lede">
              Experienced leadership driving Prem Industries India Limited
              across packaging, injection moulding, and precision sheet metal
              manufacturing.
            </p>
          </div>
        </div>
      </FirstFoldHero>

      <div className="ld-subbar">
        <div className="ld-shell">
          <nav aria-label="Breadcrumb" className="ld-breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="ld-breadcrumb-item">
                    {isLast ? (
                      <span aria-current="page">{crumb.label}</span>
                    ) : (
                      <>
                        <Link href={crumb.href}>{crumb.label}</Link>
                        <span className="ld-breadcrumb-sep" aria-hidden="true">
                          &gt;
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h2 className="ld-section-heading">Key Leadership</h2>
        </div>
      </div>

      <main className="ld-bands">
        {LEADERS.map((leader, index) => {
          const isReversed = leader.subjectSide === "right";
          return (
            <section
              key={leader.id}
              className={`ld-band ${isReversed ? "ld-band--reverse" : ""}`}
              aria-labelledby={`leader-${leader.id}`}
            >
              <div className="ld-band-bg">
                <Image
                  src={leader.image}
                  alt={`${leader.name}, ${leader.role}`}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="ld-band-bg-img"
                />
              </div>

              <div className="ld-band-full">
                <AboutSectionReveal>
                  <div className="ld-band-inner">
                    <div className="ld-band-card-col">
                      <div className="ld-band-card">
                        <h3 id={`leader-${leader.id}`} className="ld-band-name">
                          {leader.name}
                        </h3>
                        <p className="ld-band-role">{leader.role}</p>
                        <span className="ld-band-divider" aria-hidden="true" />
                        <p className="ld-band-bio">{leader.experience}</p>
                        <p className="ld-band-edu">
                          <strong>Education:</strong>{" "}
                          {leader.education.join(" · ")}
                        </p>
                        <button
                          type="button"
                          className="ld-pill-btn"
                          aria-label={`Read more about ${leader.name}`}
                          onClick={(event) => openLeader(index, event)}
                        >
                          Read More
                          <span className="ld-pill-arrow" aria-hidden="true">
                            &gt;
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </AboutSectionReveal>
              </div>
            </section>
          );
        })}
      </main>

      <dialog
        ref={dialogRef}
        className="ld-dialog"
        aria-labelledby="ld-dialog-name"
        onClose={closeModal}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeModal();
          }
        }}
      >
        <div className="ld-dialog-head">
          <span>{selectedLeader?.groupLabel ?? "Leadership Profile"}</span>
          <button
            type="button"
            className="ld-dialog-close"
            aria-label="Close leadership profile"
            onClick={closeModal}
          >
            ×
          </button>
        </div>

        {selectedLeader && (
          <>
            <div className="ld-dialog-body">
              <div className="ld-dialog-left">
                <div className="ld-dialog-portrait">
                  <Image
                    src={selectedLeader.image}
                    alt={`${selectedLeader.name}, ${selectedLeader.role}`}
                    fill
                    sizes="250px"
                    className={`ld-band-photo ld-band-photo--${selectedLeader.subjectSide}`}
                  />
                </div>
                <span className="ld-dialog-badge">
                  {selectedLeader.experienceBadge}
                </span>
              </div>

              <div className="ld-dialog-content">
                <span className="ld-dialog-role">{selectedLeader.role}</span>
                <h2 id="ld-dialog-name">{selectedLeader.name}</h2>

                <div className="ld-dialog-block">
                  <h3>Industry Experience</h3>
                  <p>{selectedLeader.experience}</p>
                </div>

                <div className="ld-dialog-block">
                  <h3>Education</h3>
                  <ul className="ld-edu-list">
                    {selectedLeader.education.map((degree) => (
                      <li key={degree}>{degree}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="ld-dialog-foot">
              <button
                type="button"
                className="ld-nav-btn"
                onClick={() => stepLeader(-1)}
              >
                ← Previous
              </button>
              <button
                type="button"
                className="ld-nav-btn"
                onClick={() => stepLeader(1)}
              >
                Next →
              </button>
            </div>
          </>
        )}
      </dialog>
    </article>
  );
}
