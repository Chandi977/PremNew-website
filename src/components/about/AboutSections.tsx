"use client";

import Image from "next/image";

import { Rubik, Open_Sans } from "next/font/google";

import { aboutPageData } from "@/lib/pages/about";

import { AboutSectionReveal, FirstFoldHero } from "./AboutFirstFold";
import "./about-page.css";

import { useEffect } from "react";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-about-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-about-sans",
  display: "swap",
});

const { legacy, overview } = aboutPageData;

const heroBreadcrumbMarkup = `
  <nav aria-label="About page breadcrumb" class="about-page-breadcrumb about-page-breadcrumb--hero">
    <ol>
      <li class="about-page-breadcrumb-item">
        <a href="/">Home</a>
        <span class="about-page-breadcrumb-sep" aria-hidden="true">/</span>
      </li>
      <li class="about-page-breadcrumb-item">
        <span aria-current="page">About Us</span>
      </li>
    </ol>
  </nav>`;

function splitAboutMarkup(aboutMarkup: string) {
  const aboutStartIndex = aboutMarkup.indexOf(legacy.startMarker);
  const aboutEndIndex = aboutMarkup.indexOf(
    legacy.endMarker,
    aboutStartIndex,
  );

  if (aboutStartIndex === -1 || aboutEndIndex === -1) {
    throw new Error("The about page legacy section markers were not found.");
  }

  return {
    legacyBefore: aboutMarkup
      .slice(0, aboutStartIndex)
      .replace(
        '<div class="fn_cs_hero_header">',
        `<div class="fn_cs_hero_header">${heroBreadcrumbMarkup}`,
      )
      .replace("<h3>About Us<span>About</span></h3>", "<h1>About Us</h1>")
      .replace(
        'style="background-size:cover;background-position:center;background-repeat:no-repeat" style="background-image:url(\'/img/hero.jpg\')"',
        'style="background-image:url(\'/about/vision.jpg\');background-size:cover;background-position:center;background-repeat:no-repeat"',
      ),
    legacyAfter: aboutMarkup
      .slice(aboutEndIndex + legacy.endMarker.length)
      .replace(
        /<!-- Blog Section -->[\s\S]*?<!-- \/Blog Section -->/,
        "",
      )
      .replaceAll(legacy.imageReplacement.from, legacy.imageReplacement.to),
  };
}

export function AboutOverviewSection() {
  return (
    <section className="about-page-section" aria-labelledby="about-mission-title">
      <div className="about-page-shell">
        <AboutSectionReveal>
          <div className="about-page-grid">
          <div className="about-page-content">
            <h2
              id="about-mission-title"
              className="about-page-heading"
            >
              {overview.heading}
            </h2>
            <span className="about-page-heading-rule" aria-hidden="true" />

            <div className="about-page-copy">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-page-media about-page-media--facility">
            <div className="about-page-media-inner">
              <Image
                src={overview.image.src}
                alt={overview.image.alt}
                fill
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
                className="about-page-image about-page-image--center"
              />
            </div>
          </div>
        </div>
        </AboutSectionReveal>

        <AboutSectionReveal delay={0.08}>
          <div className="about-page-stats" aria-label={overview.ariaLabel}>
          {overview.stats.map((stat) => (
            <div key={stat.label} className="about-page-stat">
              <span className="about-page-stat-value">{stat.value}</span>
              <span className="about-page-stat-label">{stat.label}</span>
            </div>
          ))}
          <div className="about-page-stat about-page-vision">
            <h3 className="about-page-vision-title">{overview.vision.heading}</h3>
            <p className="about-page-vision-copy">{overview.vision.copy}</p>
          </div>
        </div>
        </AboutSectionReveal>
      </div>
    </section>
  );
}

export function AboutPageSections({ aboutMarkup }: { aboutMarkup: string }) {
  const { legacyBefore, legacyAfter } = splitAboutMarkup(aboutMarkup);

  useEffect(() => {
    let retries = 0;
    const maxRetries = 100;

    const tryInit = () => {
      const $ = (window as unknown as Record<string, unknown>).jQuery;
      if (typeof $ === "function" && ($ as any).fn?.lightGallery) {
        ($ as any)(".fn_cs_lightgallery").each((_index: number, element: HTMLElement) => {
          const $el = $(element);
          if ($el.data("lightGallery")) {
            $el.data("lightGallery").destroy(true);
          }
          $el.lightGallery({
            selector: ".lightbox",
            thumbnail: 1,
            loadYoutubeThumbnail: false,
            loadVimeoThumbnail: false,
            showThumbByDefault: false,
            mode: "lg-fade",
            download: false,
            getCaptionFromTitleOrAlt: false,
          });
        });
      } else if (retries < maxRetries) {
        retries++;
        setTimeout(tryInit, 100);
      }
    };

    tryInit();

    return () => {
      retries = maxRetries;
    };
  }, []);

  return (
    <div
      className={`industify-next-body about-page-wrapper ${rubik.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <FirstFoldHero as="div" className="about-hero-fold" defaultOffset={138}>
        <div
          className="pm-legacy-part"
          dangerouslySetInnerHTML={{ __html: legacyBefore }}
        />
      </FirstFoldHero>
      <AboutOverviewSection />
      <div
        className="pm-legacy-part"
        dangerouslySetInnerHTML={{ __html: legacyAfter }}
      />
    </div>
  );
}
