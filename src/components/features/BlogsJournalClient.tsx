"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

export type BlogCategory =
  | "All articles"
  | "Events & exhibitions"
  | "Manufacturing"
  | "Corrugated packaging"
  | "Flexible packaging"
  | "Food packaging"
  | "Packaging design";

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, "All articles">;
  dateLabel: string;
  sortDate: string;
  image: string;
  alt: string;
  href: string;
}

const CATEGORIES: BlogCategory[] = [
  "All articles",
  "Events & exhibitions",
  "Manufacturing",
  "Corrugated packaging",
  "Flexible packaging",
  "Food packaging",
  "Packaging design",
];

const INITIAL_COUNT = 9;

export function BlogsJournalClient({
  articles,
}: {
  articles: BlogArticle[];
}) {
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<BlogCategory>("All articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title">("newest");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = articles.filter((item) => {
      const matchesCategory =
        activeCategory === "All articles" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "newest") return b.sortDate.localeCompare(a.sortDate);
      if (sortBy === "oldest") return a.sortDate.localeCompare(b.sortDate);
      return a.title.localeCompare(b.title);
    });
  }, [articles, activeCategory, searchQuery, sortBy]);

  const visibleArticles = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (cat: BlogCategory) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <section id="blogs-journal" className="pc-pale">
      <div className="pc-shell pc-section">
        <div className="blogs-journal-top">
          <div>
            <h2>Explore our journal</h2>
            <p>
              Find articles on packaging, product design, industrial
              manufacturing and company events.
            </p>
          </div>

          <div className="blogs-search-wrap">
            <Search
              className="blogs-search-icon"
              size={16}
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              className="blogs-search-input"
              placeholder="Search articles"
              aria-label="Search articles"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_COUNT);
              }}
            />
          </div>
        </div>

        <div
          className="blogs-tabs-bar"
          role="tablist"
          aria-label="Article categories"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`blogs-tab${activeCategory === category ? " is-active" : ""}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="blogs-toolbar">
          <span>
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </span>

          <label className="blogs-sort-wrap">
            <span>Sort</span>
            <select
              className="blogs-sort-select"
              aria-label="Sort articles"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "newest" | "oldest" | "title")
              }
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>

        {visibleArticles.length > 0 ? (
          <>
            <div className="blogs-grid">
              {visibleArticles.map((article, idx) => (
                <motion.article
                  key={article.id}
                  className="blogs-card"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 3) * 0.06, 0.12),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link href={article.href} className="blogs-card-media">
                    <div className="blogs-card-media-inner">
                      <Image
                        src={article.image}
                        alt={article.alt}
                        fill
                        sizes="(max-width: 650px) 100vw, (max-width: 980px) 50vw, 33vw"
                      />
                    </div>
                  </Link>

                  <div className="blogs-meta-row">
                    <span className="blogs-meta-cat">{article.category}</span>
                    <span className="blogs-meta-date">{article.dateLabel}</span>
                  </div>

                  <h3>
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p>{article.excerpt}</p>

                  <Link href={article.href} className="blogs-card-link">
                    <span>Read article</span>
                    <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </motion.article>
              ))}
            </div>

            <div className="blogs-load-wrap">
              {hasMore ? (
                <button
                  type="button"
                  className="blogs-load-btn"
                  onClick={() =>
                    setVisibleCount((prev) => prev + INITIAL_COUNT)
                  }
                >
                  <span>Load more articles</span>
                  <ArrowDown size={15} strokeWidth={2.2} aria-hidden="true" />
                </button>
              ) : null}
              <p className="blogs-load-count">
                Showing {visibleArticles.length} of {filtered.length} articles
              </p>
            </div>
          </>
        ) : (
          <div className="blogs-empty">
            <p>No articles match your current filter or search query.</p>
            <button
              type="button"
              className="blogs-load-btn"
              onClick={() => {
                setActiveCategory("All articles");
                setSearchQuery("");
                setVisibleCount(INITIAL_COUNT);
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
