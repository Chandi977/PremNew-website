import Image from "next/image";
import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import { CapabilityHero } from "@/components/capabilities/CapabilityHero";

import "./pdf-info-page.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pdf-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pdf-sans",
  display: "swap",
});

function SectionHeading({ id, title }) {
  return (
    <div className="pdf-info-section-head">
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function ProseSection({ section, index }) {
  return (
    <section
      className="pdf-info-section pdf-info-editorial site-section"
      data-tone={index % 2 === 0 ? "light" : "white"}
      aria-labelledby={section.id}
    >
      <div className="site-shell-tight pdf-info-shell">
        <div className={`pdf-info-editorial-grid${section.image ? " has-figure" : ""}`}>
          <div className="pdf-info-editorial-copy">
            <SectionHeading {...section} />
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items?.length ? (
              <ul className="pdf-info-rule-list">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {section.image ? (
            <div className="pdf-info-figure">
              <Image
                src={section.image}
                alt={section.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                className="pdf-info-image"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function RowsSection({ section, index, ordered = false }) {
  const ListTag = ordered ? "ol" : "ul";
  const hasDetails = section.items.some((item) => item.detail);

  return (
    <section
      className="pdf-info-section pdf-info-rows-section site-section"
      data-tone={index % 2 === 0 ? "white" : "light"}
      aria-labelledby={section.id}
    >
      <div className="site-shell-tight pdf-info-shell">
        <SectionHeading {...section} />
        <ListTag className={`pdf-info-rows${hasDetails ? " has-details" : ""}`}>
          {section.items.map((item) => (
            <li key={item.label}>
              {hasDetails ? (
                <>
                  <h3>{item.label}</h3>
                  {item.detail ? <p>{item.detail}</p> : null}
                </>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ListTag>
      </div>
    </section>
  );
}

function TimelineSection({ section, index }) {
  return (
    <section
      className="pdf-info-section pdf-info-timeline-section site-section"
      data-tone={index % 2 === 0 ? "light" : "white"}
      aria-labelledby={section.id}
    >
      <div className="site-shell-tight pdf-info-shell">
        <SectionHeading {...section} />
        <ol className="pdf-info-timeline">
          {section.items.map((item) => (
            <li key={`${item.label}-${item.detail}`}>
              <span className="pdf-info-timeline-date">{item.label}</span>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StatsSection({ section }) {
  return (
    <section className="pdf-info-section pdf-info-figures-section site-section" aria-labelledby={section.id}>
      <div className="site-shell-tight pdf-info-shell">
        <SectionHeading {...section} />
        <dl className="pdf-info-figures">
          {section.items.map((item) => (
            <div key={`${item.value}-${item.label}`}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Section({ section, index }) {
  if (section.kind === "grid") return <RowsSection section={section} index={index} />;
  if (section.kind === "list") {
    return <RowsSection section={section} index={index} ordered />;
  }
  if (section.kind === "timeline") return <TimelineSection section={section} index={index} />;
  if (section.kind === "stats") return <StatsSection section={section} />;
  return <ProseSection section={section} index={index} />;
}

/**
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.lede
 * @param {string} props.heroImage
 * @param {string} props.heroImageAlt
 * @param {Array<any>} props.sections
 * @param {Array<{ label: string; href: string }>} [props.breadcrumbs]
 * @param {"default" | "capability"} [props.heroVariant]
 */
export default function PdfInfoPage({
  title,
  lede,
  heroImage,
  heroImageAlt,
  sections,
  breadcrumbs = [],
  heroVariant = "default",
}) {
  return (
    <article
      className={`pdf-info ${rubik.variable} ${openSans.variable}`}
    >
      {heroVariant === "capability" ? (
        <CapabilityHero
          title={title}
          description={lede}
          backgroundImage={heroImage}
          backgroundImageAlt={heroImageAlt}
          breadcrumbs={breadcrumbs}
        />
      ) : (
        <>
          {Array.isArray(breadcrumbs) && breadcrumbs.length > 0 && (
            <div className="site-shell-tight pdf-info-shell">
              <nav aria-label="Breadcrumb" className="pdf-info-breadcrumb">
                <ol>
                  {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                      <li key={crumb.label} className="pdf-info-breadcrumb-item">
                        {isLast ? (
                          <span aria-current="page">{crumb.label}</span>
                        ) : (
                          <>
                            <Link href={crumb.href}>{crumb.label}</Link>
                            <span className="pdf-info-breadcrumb-sep" aria-hidden="true">
                              /
                            </span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          )}
          <header className="pdf-info-hero">
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="pdf-info-hero-image"
            />
            <div className="pdf-info-hero-inner">
              <div className="site-shell-tight pdf-info-shell pdf-info-hero-shell">
                <div className="pdf-info-hero-panel">
                  <h1>{title}</h1>
                  <p>{lede}</p>
                </div>
              </div>
            </div>
          </header>
        </>
      )}

      {sections.map((section, index) => (
        <Section key={section.id} section={section} index={index} />
      ))}
    </article>
  );
}
