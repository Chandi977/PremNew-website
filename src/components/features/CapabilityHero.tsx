import Image from "next/image";
import Link from "next/link";
import { Rubik, Open_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "@/styles/components/capability-hero.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cap-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cap-sans",
  display: "swap",
});

export interface CapabilityBreadcrumbItem {
  label: string;
  href: string;
}

export interface CapabilityHeroProps {
  title: string;
  description?: string;
  subtitle?: string;
  backgroundImage: string;
  backgroundImageAlt?: string;
  backgroundPosition?: string;
  breadcrumbs: CapabilityBreadcrumbItem[];
  existingActions?: ReactNode;
}

export function CapabilityHero({
  title,
  description,
  subtitle,
  backgroundImage,
  backgroundImageAlt,
  backgroundPosition = "65% center",
  breadcrumbs,
  existingActions,
}: CapabilityHeroProps) {
  return (
    <header
      className={`pm-capability-hero ${rubik.variable} ${openSans.variable}`}
      aria-label="Capability hero section"
    >
      <div className="pm-cap-hero-media" aria-hidden="true">
        <Image
          src={backgroundImage}
          alt={backgroundImageAlt ?? title}
          fill
          priority
          sizes="100vw"
          className="pm-cap-hero-img"
          style={{ objectPosition: backgroundPosition }}
        />
      </div>
      <div className="pm-cap-hero-scrim" aria-hidden="true" />

      <div className="pm-cap-hero-shell">
        <div className="pm-cap-hero-copy">
          {subtitle ? <p className="pm-cap-hero-subtitle">{subtitle}</p> : null}
          <h1 className="pm-cap-hero-title">{title}</h1>
          {description ? (
            <p className="pm-cap-hero-desc">{description}</p>
          ) : null}
          {existingActions ? (
            <div className="pm-cap-hero-actions">{existingActions}</div>
          ) : null}
        </div>

        {breadcrumbs.length > 0 ? (
          <nav
            className="pm-cap-hero-breadcrumb"
            aria-label="Breadcrumb"
          >
            <ol>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${crumb.href}`}>
                    {isLast ? (
                      <span
                        className="pm-cap-hero-breadcrumb-current"
                        aria-current="page"
                      >
                        {crumb.label}
                      </span>
                    ) : (
                      <>
                        <Link href={crumb.href}>{crumb.label}</Link>
                        <span
                          className="pm-cap-hero-breadcrumb-sep"
                          aria-hidden="true"
                        >
                          /
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
