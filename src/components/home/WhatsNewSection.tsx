"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import {
  homePageData,
  type NewsCategoryId,
  type NewsItem,
} from "@/lib/pages/home";

import { ArrowRightIcon } from "./ArrowRightIcon";

const { whatsNew } = homePageData;
const categories = whatsNew.categories;
const newsItems = whatsNew.items;

function NewsCard({
  item,
  variant,
}: {
  item: NewsItem;
  variant: "featured" | "secondary";
}) {
  const isFeatured = variant === "featured";

  return (
    <article
      className={
        isFeatured ? "pm-news-featured-card" : "pm-news-secondary-card"
      }
    >
      <Link href={item.href} className="pm-news-card-link">
        <span className="pm-news-media">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes={
              isFeatured
                ? "(max-width: 980px) 100vw, 62vw"
                : "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 24vw"
            }
            className="pm-news-image"
          />
        </span>
        <span className="pm-news-content">
          <span className="pm-news-category">{item.categoryLabel}</span>
          <span className="pm-news-title">{item.title}</span>
          {item.description && (
            <span className="pm-news-description">{item.description}</span>
          )}
          <span className="pm-news-cta">
            {item.cta}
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

  const visibleItems =
    activeCategory === "all"
      ? newsItems
      : newsItems.filter((item) => item.categories.includes(activeCategory));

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
            <h2 id="whats-new-title" className="pm-heading">
              {whatsNew.title}
            </h2>
          </div>
          <p className="pm-intro">{whatsNew.intro}</p>
        </div>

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
          ) : (
            <div
              className={`pm-news-grid${
                visibleItems.length > 3
                  ? " pm-news-grid--cards"
                  : visibleItems.length === 1
                    ? " pm-news-grid--single"
                    : ""
              }`}
            >
              {visibleItems.length > 3 ? (
                visibleItems.map((item) => (
                  <NewsCard key={item.id} item={item} variant="secondary" />
                ))
              ) : (
                <>
                  <NewsCard item={visibleItems[0]} variant="featured" />
                  {visibleItems.length > 1 && (
                    <div className="pm-news-stack">
                      {visibleItems.slice(1).map((item) => (
                        <NewsCard key={item.id} item={item} variant="secondary" />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
