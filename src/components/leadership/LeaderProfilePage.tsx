import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";
import { ArrowLeft } from "lucide-react";

import { LEADERS, type LeaderProfile } from "@/app/_shared/leadership-data";

import "./leader-profile.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lp-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lp-sans",
  display: "swap",
});

interface LeaderProfilePageProps {
  leader: LeaderProfile;
}

export default function LeaderProfilePage({ leader }: LeaderProfilePageProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Leadership", href: "/leadership" },
    { label: leader.name, href: `/leadership/${leader.id}` },
  ];

  const [leadParagraph, ...bodyParagraphs] = leader.biography;
  const otherLeaders = LEADERS.filter((item) => item.id !== leader.id).slice(
    0,
    4,
  );

  return (
    <article
      className={`leader-profile-page ${rubik.variable} ${openSans.variable}`}
    >
      <div className="lp-shell">
        <nav aria-label="Breadcrumb" className="lp-breadcrumb">
          <ol>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="lp-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="lp-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="lp-header">
          <div className="lp-portrait-col">
            <div className="lp-portrait-frame">
              <Image
                src={leader.portraitImage}
                alt={`${leader.name}, ${leader.role}`}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 420px"
                className="lp-portrait-img"
              />
            </div>
          </div>

          <div className="lp-intro-col">
            <h1 className="lp-name">{leader.name}</h1>
            <p className="lp-role">{leader.role}</p>

            <div className="lp-meta-line">
              <span>{leader.groupLabel}</span>
              <span className="lp-meta-dot" aria-hidden="true">
                ·
              </span>
              <span>{leader.experienceBadge}</span>
            </div>

            {leadParagraph && <p className="lp-lead">{leadParagraph}</p>}

            <div className="lp-body-prose">
              {bodyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="lp-credentials">
              <h2 className="lp-credentials-title">Education</h2>
              <ul className="lp-credentials-list">
                {leader.education.map((degree) => (
                  <li key={degree}>{degree}</li>
                ))}
              </ul>
            </div>

            <div className="lp-return">
              <Link href="/leadership" className="lp-back-link">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Leadership</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="lp-more" aria-labelledby="lp-more-heading">
        <div className="lp-shell">
          <div className="lp-more-head">
            <h2 id="lp-more-heading" className="lp-more-title">
              Leadership Team
            </h2>
            <Link href="/leadership" className="lp-more-all">
              View all leadership
            </Link>
          </div>

          <div className="lp-more-grid">
            {otherLeaders.map((peer) => (
              <Link
                key={peer.id}
                href={`/leadership/${peer.id}`}
                className="lp-peer"
              >
                <div className="lp-peer-photo">
                  <Image
                    src={peer.portraitImage}
                    alt={`${peer.name}, ${peer.role}`}
                    fill
                    sizes="(max-width: 639px) 50vw, 25vw"
                    className="lp-portrait-img"
                  />
                </div>
                <p className="lp-peer-name">{peer.name}</p>
                <p className="lp-peer-role">{peer.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
