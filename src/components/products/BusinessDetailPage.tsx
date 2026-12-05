"use client";

import Image from "next/image";
import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import { AboutSectionReveal } from "@/components/about/AboutFirstFold";

import "./business-detail.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bd-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bd-sans",
  display: "swap",
});

export interface BusinessDetailPageProps {
  title: string;
  image: string;
  imageAlt: string;
  breadcrumbs: Array<{ label: string; href: string }>;
  paragraphs: string[];
  features: string[];
  featuresHeading?: string;
  mediaBlocks?: Array<{
    heading?: string;
    image: string;
    imageAlt: string;
  }>;
  cta: {
    title: string;
    text: string;
    href: string;
    linkLabel?: string;
  };
  related: Array<{ label: string; href: string }>;
  relatedHeading?: string;
}

export function BusinessDetailPage({
  title,
  image,
  imageAlt,
  breadcrumbs,
  paragraphs,
  features,
  featuresHeading = "Division Details",
  cta,
  related,
  relatedHeading = "More in this division",
  mediaBlocks = [],
}: BusinessDetailPageProps) {
  return (
    <article
      className="bd-page"
      style={{
        "--font-bd-display": rubik.variable,
        "--font-bd-sans": openSans.variable,
      } as React.CSSProperties}
    >
      <header className="bd-hero">
        <div className="bd-hero-media">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="bd-hero-img"
          />
        </div>
        <div className="bd-shell bd-hero-inner">
          <nav aria-label="Breadcrumb" className="bd-breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="bd-breadcrumb-item">
                  {index < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="bd-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  ) : (
                    <span
                      className="bd-breadcrumb-current"
                      aria-current="page"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="bd-hero-title-wrap">
            <h1 className="bd-hero-title">{title}</h1>
          </div>
        </div>
      </header>

      <div className="bd-sidebarpage">
        <div className="bd-shell">
          <div className="bd-inner">
            <div className="bd-main">
              <div className="bd-content">
                <AboutSectionReveal>
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={index === 0 ? "bd-lede" : undefined}
                    >
                      {paragraph}
                    </p>
                  ))}
                </AboutSectionReveal>

                {features.length > 0 && (
                  <AboutSectionReveal delay={0.08}>
                    <div className="bd-features">
                      <h3 className="bd-features-heading">{featuresHeading}</h3>
                      <ul className="bd-feature-list">
                        {features.map((feature) => (
                          <li key={feature} className="bd-feature-item">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </AboutSectionReveal>
                )}

                {mediaBlocks.length > 0 && (
                  <div className="bd-media-blocks">
                    {mediaBlocks.map((block, index) => (
                      <AboutSectionReveal key={index} delay={index * 0.06}>
                        <div className="bd-media-block">
                          {block.heading && (
                            <h3 className="bd-media-heading">
                              {block.heading}
                            </h3>
                          )}
                          <Image
                            src={block.image}
                            alt={block.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1250px) 48vw, 600px"
                            className="bd-media-img"
                            style={{ aspectRatio: "16 / 10" }}
                          />
                        </div>
                      </AboutSectionReveal>
                    ))}
                  </div>
                )}

                <AboutSectionReveal delay={0.1}>
                  <div className="bd-cta">
                    <h3 className="bd-cta-title">{cta.title}</h3>
                    <p>{cta.text}</p>
                    <Link
                      href={cta.href}
                      className="bd-cta-link"
                    >
                      {cta.linkLabel ?? "Contact Us"}
                    </Link>
                  </div>
                </AboutSectionReveal>
              </div>
            </div>

            <aside className="bd-sidebar">
              {related.length > 0 && (
                <AboutSectionReveal delay={0.1}>
                  <div className="bd-related">
                    <h3 className="bd-related-heading">
                      {relatedHeading}
                    </h3>
                    <ul className="bd-related-list">
                      {related.map((item) => (
                        <li key={item.href} className="bd-related-item">
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AboutSectionReveal>
              )}
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}
