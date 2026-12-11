"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Open_Sans, Rubik } from "next/font/google";

import type { FullBlogArticle } from "@/app/_shared/blog-articles";
import { FirstFoldHero } from "@/components/about/AboutFirstFold";

import "./blog-article.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-ba-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ba-sans",
  display: "swap",
});

interface BlogArticleTemplateProps {
  article: FullBlogArticle;
  relatedArticles: FullBlogArticle[];
}

export default function BlogArticleTemplate({
  article,
  relatedArticles,
}: BlogArticleTemplateProps) {
  const [activeId, setActiveId] = useState<string>(
    article.sections[0]?.id ?? "",
  );

  useEffect(() => {
    const ids = article.sections.map((s) => s.id);
    if (ids.length === 0 || typeof IntersectionObserver === "undefined") return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [article.sections]);

  return (
    <div className={`ba-page ${rubik.variable} ${openSans.variable}`}>
      <article>
        <FirstFoldHero
          as="section"
          className="ba-hero"
          aria-labelledby="article-title"
          defaultOffset={144}
        >
          <Image
            src={article.heroImage}
            alt={article.alt}
            fill
            priority
            sizes="100vw"
            className="ba-hero-img"
          />
          <div className="ba-shell ba-hero-shell">
            <div className="ba-meta">
              <span>{article.category}</span>
              <span>{article.dateLabel}</span>
              <span>{article.readTime}</span>
            </div>
            <h1 id="article-title">{article.title}</h1>
            <p className="ba-hero-lede">{article.excerpt}</p>
            <a href="#article-body" className="ba-scroll">
              <i aria-hidden="true">↓</i>
              <span>Read article</span>
            </a>
          </div>
          <nav className="ba-breadcrumb" aria-label="Breadcrumb">
            <div className="ba-shell">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blogs">Media Centre</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{article.breadcrumbTitle}</span>
            </div>
          </nav>
        </FirstFoldHero>

        <section id="article-body" className="ba-article-section">
          <div className="ba-shell">
            <div className="ba-article-grid">
              <div className="ba-content">
                {article.sections.length > 1 && (
                  <details className="ba-mobile-toc">
                    <summary>In this article</summary>
                    <nav className="ba-toc" aria-label="Table of contents">
                      {article.sections.map((section) => (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          aria-current={
                            activeId === section.id ? "true" : undefined
                          }
                        >
                          {section.heading}
                        </a>
                      ))}
                    </nav>
                  </details>
                )}

                <p className="ba-intro">{article.intro}</p>

                {article.sections.map((section) => (
                  <div key={section.id} className="ba-section-block">
                    <h2 id={section.id}>{section.heading}</h2>
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                    {section.figure && (
                      <figure className="ba-figure">
                        <div className="ba-figure-frame">
                          <Image
                            src={section.figure.src}
                            alt={section.figure.alt}
                            fill
                            sizes="(max-width: 900px) 100vw, 790px"
                            className="ba-figure-img"
                          />
                        </div>
                        <figcaption>{section.figure.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                ))}

                <div className="ba-article-end">
                  <Link href="/blogs" className="ba-back">
                    ← Back to Media Centre
                  </Link>
                  <Link href={article.relatedProductHref} className="ba-outline">
                    {article.relatedProductLabel}
                  </Link>
                </div>
              </div>

              <aside className="ba-aside" aria-label="Article navigation">
                {article.sections.length > 0 && (
                  <>
                    <h2>In this article</h2>
                    <nav className="ba-toc" aria-label="Table of contents">
                      {article.sections.map((section) => (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          aria-current={
                            activeId === section.id ? "true" : undefined
                          }
                        >
                          {section.heading}
                        </a>
                      ))}
                    </nav>
                  </>
                )}

                <div className="ba-tools">
                  <Link href="/contact" className="ba-outline">
                    Request a Quote
                  </Link>
                  <p>
                    Speak with our packaging and manufacturing specialists for
                    custom B2B programs.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </article>

      {relatedArticles.length > 0 && (
        <section className="ba-related" aria-labelledby="ba-related-heading">
          <div className="ba-shell">
            <div className="ba-related-head">
              <h2 id="ba-related-heading">Related articles</h2>
              <Link href="/blogs" className="ba-back">
                View all articles →
              </Link>
            </div>

            <div className="ba-related-grid">
              {relatedArticles.map((item) => (
                <article key={item.slug} className="ba-related-item">
                  <Link
                    href={`/blogs/${item.slug}`}
                    className="ba-related-thumb"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="ba-related-img"
                    />
                  </Link>
                  <div className="ba-meta ba-related-meta">
                    <span>{item.category}</span>
                    <span>{item.dateLabel}</span>
                  </div>
                  <h3>
                    <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p>{item.excerpt}</p>
                  <Link href={`/blogs/${item.slug}`} className="ba-related-cta">
                    Read article →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
