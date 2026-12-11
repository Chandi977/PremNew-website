import Image from "next/image";
import Link from "next/link";

import { AboutSectionReveal } from "@/components/about/AboutFirstFold";
import type { ProductGuideContent, ProductGuideFormatItem } from "@/app/_shared/product-guides";

import "./product-guide.css";

function FormatIcon({ kind }: { kind: ProductGuideFormatItem["icon"] }) {
  switch (kind) {
    case "boxes":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 6 40 14v20L24 42 8 34V14L24 6Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
          <path d="M8 14l16 8 16-8M24 22v20M16 10l16 8" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "trays":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M6 20h36l-4 18H10L6 20ZM12 20l4-9h16l4 9"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path d="M16 28h16M18 33h12" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "pallets":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M6 16h36v6H6zM6 30h36v6H6zM10 22v8M24 22v8M38 22v8M10 36v4M24 36v4M38 36v4"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </svg>
      );
    case "displays":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M12 8h24v32H12zM12 18h24M12 28h24M19 13h10M19 23h10"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </svg>
      );
  }
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

interface ProductGuideProps {
  guide: ProductGuideContent;
  related: Array<{ label: string; href: string }>;
  relatedHeading?: string;
  badgeSub?: string;
}

export function ProductGuide({
  guide,
  relatedHeading = "Related Solutions",
  badgeSub = "PREM",
}: ProductGuideProps) {
  return (
    <article className="corrugated-guide">
      {/* 1. Overlapping Navy Introduce Box (index-2 fn_cs_introduce_wrap) */}
      <section className="ind-introduce-section" id="overview">
        <div className="ind-shell">
          <AboutSectionReveal>
            <div className="ind-introduce-box">
            <div className="ind-introduce-left">
              <span className="ind-eyebrow">{guide.introduce.eyebrow}</span>
              <h2>{guide.introduce.heading}</h2>
              <p>{guide.introduce.description}</p>
              <a
                className="ind-circle-btn"
                href="#formats"
                aria-label="Explore corrugated product formats"
              >
                <ArrowRightIcon />
              </a>
            </div>
            <div className="ind-introduce-right">
              <div className="ind-badge-frame">
                <span className="ind-badge-title">{guide.introduce.badgeLabel}</span>
                <div className="ind-badge-stat">
                  <strong>{guide.introduce.badgeValue}</strong>
                  <span>{guide.introduce.badgeCaption}</span>
                </div>
              </div>
            </div>
            </div>
          </AboutSectionReveal>
        </div>
      </section>

      {/* 2. 4-Column Classic Formats Grid (index-2 fn_cs_services_classic) */}
      <section className="ind-services-section" id="formats">
        <div className="ind-shell">
          <AboutSectionReveal>
            <ul className="ind-services-grid">
            {guide.formats.map((item) => (
              <li key={item.name}>
                <div className="ind-service-icon">
                  <FormatIcon kind={item.icon} />
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a className="ind-more-link" href="#ply-specs">
                  <span>More Details</span>
                  <ArrowRightIcon />
                </a>
              </li>
            ))}
            </ul>
          </AboutSectionReveal>
        </div>
      </section>

      {/* 3. Split Navy + Vertical Red Badge + Product Visual (index-2 fn_cs_info_rating) */}
      <section className="ind-rating-section" id="ply-specs">
        <div className="ind-rating-left">
          <div className="ind-rating-left-inner">
            <h2>{guide.splitBanner.heading}</h2>
            <p>{guide.splitBanner.description}</p>
            <a className="ind-video-link" href={guide.splitBanner.ctaHref}>
              <span className="ind-video-circle" aria-hidden="true">
                <ArrowRightIcon />
              </span>
              <span>{guide.splitBanner.ctaLabel}</span>
            </a>
          </div>
        </div>

        <div className="ind-rating-strip" aria-hidden="true">
          <div className="ind-strip-ribbon">
            <span className="ind-strip-stars">★ ★ ★</span>
            <strong>{guide.splitBanner.stripValue}</strong>
            <span>{guide.splitBanner.stripLabel}</span>
          </div>
          <div className="ind-strip-line" />
          <div className="ind-strip-vertical">
            {guide.splitBanner.stripVertical || "PREM INDUSTRIES INDIA LIMITED"}
          </div>
        </div>

        <div
          className={`ind-rating-right ${
            guide.splitBanner.imageFit === "cover" ? "ind-rating-right--cover" : ""
          }`}
        >
          <Image
            src={guide.splitBanner.image}
            alt={guide.splitBanner.imageAlt}
            fill
            sizes="(max-width: 980px) 100vw, 48vw"
          />
        </div>
      </section>

      {/* 4. Guiding Principles / Manufacturing Pillars (index-2 fn_cs_principles) */}
      <section className="ind-principles-section" id="manufacturing">
        <AboutSectionReveal>
          <div className="ind-shell ind-principles-grid">
          <div className="ind-principles-copy">
            <h2>{guide.pillars.heading}</h2>
            {guide.pillars.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="ind-principles-cards">
            {guide.pillars.items.map((item) => (
              <div className="ind-principle-card" key={item.number}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="ind-card-num" aria-hidden="true">
                  {item.number}
                </span>
              </div>
            ))}
          </div>
          </div>
        </AboutSectionReveal>
      </section>

      {/* 5. Sticky White Column + Dark Horizontal Split Showcase (fn_cs_project_sticky_full) */}
      <section className="ind-sticky-section" id="applications">
        <div className="ind-sticky-grid">
          <aside className="ind-sticky-left">
            <div className="ind-sticky-intro">
              <h2>{guide.showcase.cardHeading}</h2>
              <span className="ind-sticky-rule" aria-hidden="true" />
              <p>{guide.showcase.cardDescription}</p>
              <div className="ind-sticky-actions">
                <Link className="ind-sticky-cta" href={guide.showcase.ctaHref}>
                  {guide.showcase.ctaLabel}
                </Link>
                {guide.showcase.secondaryHref && guide.showcase.secondaryLabel ? (
                  <a
                    className="ind-sticky-secondary"
                    href={guide.showcase.secondaryHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {guide.showcase.secondaryLabel} ↗
                  </a>
                ) : null}
              </div>
            </div>
          </aside>

          <div className="ind-sticky-right">
            <article className="ind-showcase-row">
              <div className="ind-showcase-media">
                <Image
                  src={guide.showcase.facilityImage}
                  alt={guide.showcase.facilityAlt}
                  fill
                  sizes="(max-width: 980px) 100vw, 42vw"
                />
              </div>
              <div className="ind-showcase-body">
                <h3>{guide.showcase.facilityTitle}</h3>
                <p>{guide.showcase.facilityAlt}</p>
                <span className="ind-showcase-divider" aria-hidden="true" />
                <Link className="ind-showcase-link" href="/infrastructure">
                  <span>View Infrastructure</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>

            {guide.showcase.lineImage && guide.showcase.lineTitle && (
              <article className="ind-showcase-row">
                <div className="ind-showcase-media">
                  <Image
                    src={guide.showcase.lineImage}
                    alt={guide.showcase.lineAlt ?? guide.showcase.lineTitle}
                    fill
                    sizes="(max-width: 980px) 100vw, 42vw"
                  />
                </div>
                <div className="ind-showcase-body">
                  <h3>{guide.showcase.lineTitle}</h3>
                  <p>{guide.showcase.lineAlt ?? guide.showcase.lineTitle}</p>
                  <span className="ind-showcase-divider" aria-hidden="true" />
                  <Link className="ind-showcase-link" href="/quality">
                    <span>Quality &amp; Testing</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            )}

            {guide.showcase.rows && guide.showcase.rows.length > 0 && (
              <article className="ind-showcase-card">
                <div className="ind-ply-panel">
                  <div
                    className="ind-ply-diagram"
                    role="img"
                    aria-label="Diagram comparing 3-ply, 5-ply and 7-ply corrugated board"
                  >
                    {[3, 5, 7].map((ply, index) => (
                      <div className="ind-ply-row" key={ply}>
                        <div className="ind-ply-name">
                          <strong>{ply} Ply</strong>
                          <span>{["Single wall", "Double wall", "Triple wall"][index]}</span>
                        </div>
                        <div className={`ind-board ind-board--${ply}`} aria-hidden="true">
                          {Array.from({ length: ply }).map((_, layerIndex) => (
                            <span
                              className={layerIndex % 2 === 0 ? "ind-liner" : "ind-flute"}
                              key={layerIndex}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="ind-table-wrap" tabIndex={0} aria-label="Ply comparison table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Ply</th>
                          <th scope="col">Structure</th>
                          <th scope="col">Typical use</th>
                        </tr>
                      </thead>
                      <tbody>
                        {guide.showcase.rows.map((row) => (
                          <tr key={row.construction}>
                            <th scope="row">{row.construction}</th>
                            <td>{row.structure}</td>
                            <td>{row.typicalUse}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="ind-showcase-foot">
                  <h3>{guide.showcase.comparisonTitle ?? "Board Comparison"}</h3>
                  <Link className="ind-more-link" href="/contact">
                    <span>Request Specification</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 6. 3-Column Related Products (index-2 fn_cs_triple_blog_modern) */}
      <section className="ind-related-section" id="related">
        <div className="ind-related-overlay" aria-hidden="true" />
        <div className="ind-shell">
          <AboutSectionReveal>
            <div className="ind-main-title">
              <h2>{relatedHeading}</h2>
              <Link href="/products">See All Products</Link>
            </div>
          </AboutSectionReveal>

          <AboutSectionReveal delay={0.08}>
            <div className="ind-triple-grid">
            {guide.relatedCards.map((card) => (
              <article className="ind-blog-card" key={card.href}>
                <div className="ind-blog-media">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="ind-date-badge" aria-hidden="true">
                    <strong>{card.badge}</strong>
                    <span>{badgeSub}</span>
                  </div>
                </div>
                <div className="ind-blog-body">
                  <span className="ind-blog-cat">{card.category}</span>
                  <h3>{card.title}</h3>
                  <Link className="ind-dark-btn" href={card.href}>
                    View Product
                  </Link>
                </div>
              </article>
            ))}
            </div>
          </AboutSectionReveal>
        </div>
      </section>
    </article>
  );
}
