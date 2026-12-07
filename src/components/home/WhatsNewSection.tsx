"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import {
  homePageData,
  type NewsCategoryId,
  type NewsItem,
} from "@/app/_shared/pages/home";

import { ArrowRightIcon } from "./ArrowRightIcon";
import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";

const { whatsNew } = homePageData;
const categories = whatsNew.categories;
const newsItems = whatsNew.items;

function FeaturedNewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="pm-news-featured">
      <Link href={item.href} className="pm-news-featured-link" aria-label={item.title}>
        <span className="pm-news-featured-media">
          <span className="pm-news-featured-frame">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(max-width: 980px) 100vw, 28vw"
              className="pm-news-image"
            />
          </span>
        </span>
        <span className="pm-news-featured-body">
          <span className="pm-news-featured-cat">{item.categoryLabel}</span>
          <span className="pm-news-featured-title">{item.title}</span>
          {item.description && (
            <span className="pm-news-featured-desc">{item.description}</span>
          )}
          <span className="pm-news-featured-btn">
            <span>{item.cta}</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
          <span className="pm-news-featured-corner" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}

function CompactNewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="pm-news-compact">
      <Link href={item.href} className="pm-news-compact-link" aria-label={item.title}>
        <span className="pm-news-compact-media">
          <span className="pm-news-compact-frame">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 980px) 40vw, 180px"
              className="pm-news-image"
            />
          </span>
        </span>
        <span className="pm-news-compact-body">
          <span className="pm-news-category">{item.categoryLabel}</span>
          <span className="pm-news-title">{item.title}</span>
          {item.description && (
            <span className="pm-news-description">{item.description}</span>
          )}
          <span className="pm-news-link">
            <span>{item.cta}</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="pm-news-card">
      <Link href={item.href} className="pm-news-card-link" aria-label={item.title}>
        <span className="pm-news-media">
          <span className="pm-news-media-frame">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="pm-news-image"
              loading={item.id === newsItems[0].id ? "eager" : "lazy"}
            />
          </span>
        </span>
        <span className="pm-news-content">
          <span className="pm-news-category">{item.categoryLabel}</span>
          <span className="pm-news-title">{item.title}</span>
          {item.description && (
            <span className="pm-news-description">{item.description}</span>
          )}
          <span className="pm-news-link">
            <span>{item.cta}</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

export function WhatsNewSection() {
  const [activeCategory, setActiveCategory] = useState<NewsCategoryId>("all");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = useReducedMotion();

  const visibleItems =
    activeCategory === "all"
      ? newsItems
      : newsItems.filter((item) => item.categories.includes(activeCategory));

  const useBentoLayout = visibleItems.length >= 3;
  const featuredItem = useBentoLayout ? visibleItems[0] : null;
  const sideItems = useBentoLayout ? visibleItems.slice(1, 3) : [];
  const bottomItems = useBentoLayout ? visibleItems.slice(3) : visibleItems;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="whats-new"
      className="pm-section pm-whats-new"
      aria-labelledby="whats-new-title"
    >
      <div className="pm-shell">
        <div className="pm-section-head">
          <div>
            <HomeTitleReveal>
              <h2 id="whats-new-title" className="pm-heading">
                {whatsNew.title}
              </h2>
            </HomeTitleReveal>
          </div>
          <HomeSubtitleReveal delay={0.08}>
            <p className="pm-intro">{whatsNew.intro}</p>
          </HomeSubtitleReveal>
        </div>

        <HomeSubtitleReveal delay={0.12}>
          <div
            className="pm-news-tabs"
            role="tablist"
            aria-label={whatsNew.filterLabel}
          >
          {categories.map((category, index) => {
            const isActive = category.id === activeCategory;

            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                className={`pm-news-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {category.label}
              </button>
            );
          })}
          </div>
        </HomeSubtitleReveal>

        <p className="pm-visually-hidden" aria-live="polite">
          {whatsNew.showing}
          {visibleItems.length}{" "}
          {visibleItems.length === 1 ? whatsNew.update : whatsNew.updates}
        </p>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeCategory}`}
          tabIndex={0}
          className="pm-news-panel"
        >
          {visibleItems.length === 0 ? (
            <p className="pm-news-empty">{whatsNew.empty}</p>
          ) : reduced ? (
            <div className="pm-news-layout">
              {useBentoLayout && featuredItem ? (
                <div className="pm-news-bento">
                  <FeaturedNewsCard item={featuredItem} />
                  <div className="pm-news-side">
                    {sideItems.map((item) => (
                      <CompactNewsCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ) : null}
              {bottomItems.length > 0 ? (
                <div className="pm-news-grid">
                  {bottomItems.map((item) => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                className="pm-news-layout"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {useBentoLayout && featuredItem ? (
                  <div className="pm-news-bento">
                    <HomeColumnReveal delay={0.02}>
                      <FeaturedNewsCard item={featuredItem} />
                    </HomeColumnReveal>
                    <div className="pm-news-side">
                      {sideItems.map((item, idx) => (
                        <HomeColumnReveal key={item.id} delay={(idx + 1) * 0.06}>
                          <CompactNewsCard item={item} />
                        </HomeColumnReveal>
                      ))}
                    </div>
                  </div>
                ) : null}
                {bottomItems.length > 0 ? (
                  <div className="pm-news-grid">
                    {bottomItems.map((item, index) => (
                      <HomeColumnReveal key={item.id} delay={index * 0.06}>
                        <NewsCard item={item} />
                      </HomeColumnReveal>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
