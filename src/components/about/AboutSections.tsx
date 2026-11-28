import Image from "next/image";

import "@/components/home/home-sections.css";
import { originalPages } from "@/lib/content/original-pages";
import { aboutPageData } from "@/lib/pages/about";

const { legacy, overview } = aboutPageData;
const aboutMarkup = originalPages["/about"].html;
const aboutStartIndex = aboutMarkup.indexOf(legacy.startMarker);
const aboutEndIndex = aboutMarkup.indexOf(legacy.endMarker, aboutStartIndex);

if (aboutStartIndex === -1 || aboutEndIndex === -1) {
  throw new Error("The about page legacy section markers were not found.");
}

const legacyBefore = aboutMarkup.slice(0, aboutStartIndex);
const legacyAfter = aboutMarkup
  .slice(aboutEndIndex + legacy.endMarker.length)
  .replaceAll(legacy.imageReplacement.from, legacy.imageReplacement.to);

function AboutOverviewSection() {
  return (
    <section
      className="pm-section pm-about pm-about--page"
      aria-labelledby="about-mission-title"
    >
      <div className="pm-shell">
        <div className="pm-about-grid pm-about-grid--page">
          <div className="pm-about-content">
            <h2
              id="about-mission-title"
              className="pm-about-heading pm-about-heading--mission"
            >
              {overview.heading}
            </h2>

            <div className="pm-about-copy">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pm-stats" aria-label={overview.ariaLabel}>
              {overview.stats.map((stat) => (
                <div key={stat.label} className="pm-stat">
                  <span className="pm-stat-value">{stat.value}</span>
                  <span className="pm-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="pm-about-vision">
              <h3 className="pm-about-vision-title">{overview.vision.heading}</h3>
              <p className="pm-about-vision-copy">{overview.vision.copy}</p>
            </div>
          </div>

          <div className="pm-about-media pm-about-media--facility">
            <div className="pm-about-media-inner">
              <Image
                src={overview.image.src}
                alt={overview.image.alt}
                fill
                sizes="(max-width: 980px) 100vw, 46vw"
                className="pm-about-image pm-about-image--center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPageSections() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <div
        className="pm-legacy-part"
        dangerouslySetInnerHTML={{ __html: legacyBefore }}
      />
      <AboutOverviewSection />
      <div
        className="pm-legacy-part"
        dangerouslySetInnerHTML={{ __html: legacyAfter }}
      />
    </div>
  );
}
