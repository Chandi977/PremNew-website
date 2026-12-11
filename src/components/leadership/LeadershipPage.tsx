"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Open_Sans, Rubik } from "next/font/google";

import { LEADERS } from "@/app/_shared/leadership-data";
import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";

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

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
];

export default function LeadershipPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return;

    const syncNavHeight = () => {
      const desktopHeader = document.querySelector<HTMLElement>(
        ".industify_fn_header",
      );
      const mobileHeader = document.querySelector<HTMLElement>(
        ".industify_fn_mobilemenu_wrap",
      );

      const desktopHeight = desktopHeader
        ? Math.round(desktopHeader.getBoundingClientRect().height)
        : 0;
      const mobileHeight = mobileHeader
        ? Math.round(mobileHeader.getBoundingClientRect().height)
        : 0;

      const activeHeight =
        desktopHeight > 0 ? desktopHeight : mobileHeight > 0 ? mobileHeight : 94;

      pageEl.style.setProperty("--ld-nav-height", `${activeHeight}px`);
    };

    syncNavHeight();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncNavHeight)
        : null;

    const desktopHeader = document.querySelector(".industify_fn_header");
    const mobileHeader = document.querySelector(".industify_fn_mobilemenu_wrap");
    if (ro) {
      if (desktopHeader) ro.observe(desktopHeader);
      if (mobileHeader) ro.observe(mobileHeader);
    }

    window.addEventListener("resize", syncNavHeight, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncNavHeight);
    };
  }, []);

  return (
    <article
      ref={pageRef}
      className={`leadership-page ${rubik.variable} ${openSans.variable}`}
    >
      <FirstFoldHero as="header" className="ld-hero" defaultOffset={94}>
        <div className="ld-hero-bg" aria-hidden="true">
          <Image src="/unit/Unit4.png" alt="" fill priority sizes="100vw" />
        </div>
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
      </FirstFoldHero>

      <main className="ld-bands">
        {LEADERS.map((leader, index) => {
          const isReversed = leader.subjectSide === "right";
          return (
            <section
              key={leader.id}
              className={`ld-band ${isReversed ? "ld-band--reverse" : ""}`}
              style={{ zIndex: index + 1 }}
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
                <div className="ld-mobile-identity" aria-hidden="true">
                  <div className="ld-mobile-identity-inner">
                    <p className="ld-mobile-name">{leader.name}</p>
                    <p className="ld-mobile-role">{leader.role}</p>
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
                          <h3
                            id={`leader-${leader.id}`}
                            className="ld-band-name"
                          >
                            {leader.name}
                          </h3>
                          <p className="ld-band-role">{leader.role}</p>
                          <span
                            className="ld-band-divider"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="ld-band-bio">{leader.experience}</p>
                        <p className="ld-band-edu">
                          <strong>Education:</strong>{" "}
                          {leader.education.join(" · ")}
                        </p>
                        <Link
                          href={`/leadership/${leader.id}`}
                          className="ld-pill-btn"
                          aria-label={`Read biography of ${leader.name}`}
                        >
                          Read More
                          <span className="ld-pill-arrow" aria-hidden="true">
                            &gt;
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </AboutSectionReveal>
              </div>
            </section>
          );
        })}
      </main>
    </article>
  );
}
