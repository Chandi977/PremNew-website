"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { ArrowRightIcon } from "./ArrowRightIcon";
import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";

type NewsCategoryId =
  | "all"
  | "new-launches"
  | "packaging"
  | "sheet-metal"
  | "injection-moulding"
  | "events";
const categoryIds: NewsCategoryId[] = [
  "all",
  "new-launches",
  "packaging",
  "sheet-metal",
  "injection-moulding",
  "events",
];

function FeaturedChimneyCard() {
  return (
    <article className="pm-news-featured">
      <Link
        href="/redirects/whatsnew/chimney"
        className="pm-news-featured-link"
        aria-label="Now Entering Chimney and ODM Segment"
      >
        <span className="pm-news-featured-media">
          <span className="pm-news-featured-frame">
            <Image
              src="/whatsnew/chimneys/1.webp"
              alt="Now Entering Chimney and ODM Segment"
              fill
              sizes="(max-width: 980px) 100vw, 28vw"
              className="pm-news-image"
            />
          </span>
        </span>
        <span className="pm-news-featured-body">
          <span className="pm-news-featured-cat">New Launch</span>
          <span className="pm-news-featured-title">
            Now Entering Chimney and ODM Segment
          </span>
          <span className="pm-news-featured-desc">
            Innovation-led chimney solutions built for modern kitchens.
          </span>
          <span className="pm-news-featured-btn">
            <span>View Update</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
          <span className="pm-news-featured-corner" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}

function CompactCoolerCard() {
  return (
    <article className="pm-news-compact">
      <Link
        href="/redirects/whatsnew/coolers"
        className="pm-news-compact-link"
        aria-label="Coolers and OEM Segments"
      >
        <span className="pm-news-compact-media">
          <span className="pm-news-compact-frame">
            <Image
              src="/whatsnew/coolers/cooler.webp"
              alt="Coolers and OEM Segments"
              fill
              sizes="(max-width: 980px) 40vw, 180px"
              className="pm-news-image"
            />
          </span>
        </span>
        <span className="pm-news-compact-body">
          <span className="pm-news-category">New Launch</span>
          <span className="pm-news-title">Coolers and OEM Segments</span>
          <span className="pm-news-description">
            High-performance cooler solutions built for reliable everyday use.
          </span>
          <span className="pm-news-link">
            <span>View Update</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

function CompactAaharCard() {
  return (
    <article className="pm-news-compact">
      <Link
        href="/blogs/aahar-2026-delhi"
        className="pm-news-compact-link"
        aria-label="Prem Industries India Limited At AAHAR 2026, New Delhi"
      >
        <span className="pm-news-compact-media">
          <span className="pm-news-compact-frame">
            <Image
              src="/aahar/AaharBanner2026.webp"
              alt="Prem Industries India Limited at AAHAR 2026, New Delhi"
              fill
              sizes="(max-width: 980px) 40vw, 180px"
              className="pm-news-image"
            />
          </span>
        </span>
        <span className="pm-news-compact-body">
          <span className="pm-news-category">Recent Event</span>
          <span className="pm-news-title">
            Prem Industries India Limited At AAHAR 2026, New Delhi
          </span>
          <span className="pm-news-description">
            Prem Industries India Limited marked its recent event presence at
            AAHAR 2026 in Bharat Mandapam, New Delhi, presenting its packaging
            and manufacturing capabilities to food and hospitality buyers.
          </span>
          <span className="pm-news-link">
            <span>View Update</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

function RegularCard({
  href,
  label,
  title,
  description,
  image,
  alt,
  cta,
  eager = false,
}: {
  href: string;
  label: string;
  title: string;
  description?: string;
  image: string;
  alt: string;
  cta: string;
  eager?: boolean;
}) {
  return (
    <article className="pm-news-card">
      <Link href={href} className="pm-news-card-link" aria-label={title}>
        <span className="pm-news-media">
          <span className="pm-news-media-frame">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="pm-news-image"
              loading={eager ? "eager" : "lazy"}
            />
          </span>
        </span>
        <span className="pm-news-content">
          <span className="pm-news-category">{label}</span>
          <span className="pm-news-title">{title}</span>
          {description ? (
            <span className="pm-news-description">{description}</span>
          ) : null}
          <span className="pm-news-link">
            <span>{cta}</span>
            <ArrowRightIcon className="pm-news-arrow" />
          </span>
        </span>
      </Link>
    </article>
  );
}

function ChimneyCard() {
  return (
    <RegularCard
      href="/redirects/whatsnew/chimney"
      label="New Launch"
      title="Now Entering Chimney and ODM Segment"
      description="Innovation-led chimney solutions built for modern kitchens."
      image="/whatsnew/chimneys/1.webp"
      alt="Now Entering Chimney and ODM Segment"
      cta="View Update"
      eager
    />
  );
}
function CoolerCard() {
  return (
    <RegularCard
      href="/redirects/whatsnew/coolers"
      label="New Launch"
      title="Coolers and OEM Segments"
      description="High-performance cooler solutions built for reliable everyday use."
      image="/whatsnew/coolers/cooler.webp"
      alt="Coolers and OEM Segments"
      cta="View Update"
    />
  );
}
function AaharCard() {
  return (
    <RegularCard
      href="/blogs/aahar-2026-delhi"
      label="Recent Event"
      title="Prem Industries India Limited At AAHAR 2026, New Delhi"
      description="Prem Industries India Limited marked its recent event presence at AAHAR 2026 in Bharat Mandapam, New Delhi, presenting its packaging and manufacturing capabilities to food and hospitality buyers."
      image="/aahar/AaharBanner2026.webp"
      alt="Prem Industries India Limited at AAHAR 2026, New Delhi"
      cta="View Update"
    />
  );
}
function PackagingCard() {
  return (
    <RegularCard
      href="/products/corrugated-boxes"
      label="Corrugated Boxes"
      title="Corrugated Packaging"
      description="Our corrugated packaging is one of North India's leading, vertically integrated manufacturers, offering a broad range of converting capabilities and high-quality corrugated materials and machines designed to protect, promote, deliver and display your products."
      image="/home/sector-packagingsector.webp"
      alt="Corrugated packaging at Prem Industries India Limited"
      cta="Explore Products"
    />
  );
}
function SheetMetalCard() {
  return (
    <RegularCard
      href="/sheet-metal-components"
      label="Sheet Metal Component Division"
      title="Sheet Metal and Components"
      description="Prem Industries India Limited will serve as your trusted partner in providing top-tier sheet fabrication services. With a fully-equipped in-house tool room for preventive and immediate maintenance of moulds/tools, we will help you cater to all your fabrication needs with precision and quality."
      image="/home/press-new.webp"
      alt="Sheet metal fabrication at Prem Industries India Limited"
      cta="View Update"
    />
  );
}
function InjectionCard() {
  return (
    <RegularCard
      href="/injection-molding"
      label="FUTURE EXPANSION"
      title="Plastic Injection Moulding (200 cr.): 2024-2027"
      image="/home/injection.webp"
      alt="Injection moulding machinery at Prem Industries India Limited"
      cta="View Update"
    />
  );
}

function NewsResults({
  activeCategory,
  animated,
}: {
  activeCategory: NewsCategoryId;
  animated: boolean;
}) {
  const reveal = (node: ReactNode, delay: number) =>
    animated ? <HomeColumnReveal delay={delay}>{node}</HomeColumnReveal> : node;
  if (activeCategory === "all")
    return (
      <>
        <div className="pm-news-bento">
          {reveal(<FeaturedChimneyCard />, 0.02)}
          <div className="pm-news-side">
            {reveal(<CompactCoolerCard />, 0.06)}
            {reveal(<CompactAaharCard />, 0.12)}
          </div>
        </div>
        <div className="pm-news-grid">
          {reveal(<PackagingCard />, 0)}
          {reveal(<SheetMetalCard />, 0.06)}
          {reveal(<InjectionCard />, 0.12)}
        </div>
      </>
    );
  if (activeCategory === "new-launches")
    return (
      <div className="pm-news-grid">
        {reveal(<ChimneyCard />, 0)}
        {reveal(<CoolerCard />, 0.06)}
      </div>
    );
  if (activeCategory === "packaging")
    return <div className="pm-news-grid">{reveal(<PackagingCard />, 0)}</div>;
  if (activeCategory === "sheet-metal")
    return <div className="pm-news-grid">{reveal(<SheetMetalCard />, 0)}</div>;
  if (activeCategory === "injection-moulding")
    return <div className="pm-news-grid">{reveal(<InjectionCard />, 0)}</div>;
  return <div className="pm-news-grid">{reveal(<AaharCard />, 0)}</div>;
}

export function WhatsNewSection() {
  const [activeCategory, setActiveCategory] = useState<NewsCategoryId>("all");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = useReducedMotion();
  const visibleCount =
    activeCategory === "all" ? 6 : activeCategory === "new-launches" ? 2 : 1;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight")
      nextIndex = (index + 1) % categoryIds.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + categoryIds.length) % categoryIds.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = categoryIds.length - 1;
    else return;
    event.preventDefault();
    setActiveCategory(categoryIds[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const tabProps = (id: NewsCategoryId, index: number) => ({
    ref: (node: HTMLButtonElement | null) => {
      tabRefs.current[index] = node;
    },
    id: `${baseId}-tab-${id}`,
    type: "button" as const,
    role: "tab",
    "aria-selected": activeCategory === id,
    "aria-controls": `${baseId}-panel`,
    tabIndex: activeCategory === id ? 0 : -1,
    className: `pm-news-tab${activeCategory === id ? " is-active" : ""}`,
    onClick: () => setActiveCategory(id),
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) =>
      handleTabKeyDown(event, index),
  });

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
                What&apos;s New at Prem?
              </h2>
            </HomeTitleReveal>
          </div>
          <HomeSubtitleReveal delay={0.08}>
            <p className="pm-intro">
              To pioneer innovative, eco-conscious packaging solutions,
              fostering enduring partnerships and enhancing brand value.
            </p>
          </HomeSubtitleReveal>
        </div>
        <HomeSubtitleReveal delay={0.12}>
          <div
            className="pm-news-tabs"
            role="tablist"
            aria-label="Filter updates by category"
          >
            <button {...tabProps("all", 0)}>All Updates</button>
            <button {...tabProps("new-launches", 1)}>New Launches</button>
            <button {...tabProps("packaging", 2)}>Packaging</button>
            <button {...tabProps("sheet-metal", 3)}>Sheet Metal</button>
            <button {...tabProps("injection-moulding", 4)}>
              Injection Moulding
            </button>
            <button {...tabProps("events", 5)}>Events &amp; Exhibitions</button>
          </div>
        </HomeSubtitleReveal>
        <p className="pm-visually-hidden" aria-live="polite">
          Showing {visibleCount} {visibleCount === 1 ? "update." : "updates."}
        </p>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeCategory}`}
          tabIndex={0}
          className="pm-news-panel"
        >
          {reduced ? (
            <div className="pm-news-layout">
              <NewsResults activeCategory={activeCategory} animated={false} />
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
                <NewsResults activeCategory={activeCategory} animated />
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
