"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { ManufacturingUnit } from "./data";

function extractCityLabel(location: string): string {
  const lower = location.toLowerCase();
  if (lower.includes("greater noida")) return "GREATER NOIDA, UP";
  if (lower.includes("dadri")) return "DADRI, UP";
  if (lower.includes("ghaziabad")) return "GHAZIABAD, UP";
  return "UTTAR PRADESH";
}

function FactoryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 21V9l6 4V9l6 4V4h6v17H3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7 17h2M11 17h2M15 17h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6-5.686-6-10.5a6 6 0 1 1 12 0C18 15.314 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M12.5 8H3.5M7 4.5 3.5 8 7 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

interface ManufacturingFacilitiesShowcaseProps {
  units: ManufacturingUnit[];
}

/**
 * Interactive 4-unit manufacturing facilities showcase with angled featured frame,
 * synchronized thumbnail selector, pagination indicators, keyboard and swipe navigation.
 */
export function ManufacturingFacilitiesShowcase({
  units,
}: ManufacturingFacilitiesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [textVisible, setTextVisible] = useState(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = units.length;
  const activeUnit = units[activeIndex] ?? units[0];

  const selectUnit = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
      setTextVisible(false);
      transitionTimerRef.current = setTimeout(() => {
        setActiveIndex(normalized);
        setTextVisible(true);
      }, 150);
    },
    [activeIndex, total],
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handlePrev = useCallback(() => {
    selectUnit(activeIndex - 1);
  }, [activeIndex, selectUnit]);

  const handleNext = useCallback(() => {
    selectUnit(activeIndex + 1);
  }, [activeIndex, selectUnit]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      }
    },
    [handleNext, handlePrev],
  );

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  if (total === 0) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      className="ind3-facilities-section"
      id="infra-facilities"
      aria-labelledby="infra-facilities-heading"
      onKeyDown={handleKeyDown}
    >
      <div className="ind3-shell">
        <div className="ind3-facilities-top">
          {/* Left Editorial Column */}
          <div className="ind3-facilities-intro">
            <div className="ind3-facilities-eyebrow">
              <span className="ind3-facilities-eyebrow-rule" aria-hidden="true" />
              <span>MANUFACTURING NETWORK</span>
            </div>

            <h2 id="infra-facilities-heading">
              Our
              <br />
              Manufacturing
              <br />
              <em>Facilities</em>
            </h2>

            <p className="ind3-facilities-lede">
              Four dedicated industrial units across Ghaziabad, Greater Noida and Dadri, supporting
              packaging and metal engineering programmes.
            </p>

            <div className="ind3-facilities-meta">
              <div className="ind3-facilities-stat">
                <strong>{formattedTotal}</strong>
                <span>Industrial Units</span>
              </div>
              <div className="ind3-facilities-divider" aria-hidden="true" />
              <div className="ind3-facilities-scope">
                <span className="ind3-facilities-scope-icon" aria-hidden="true">
                  <FactoryIcon />
                </span>
                <span>
                  Packaging &amp;
                  <br />
                  Metal Engineering
                </span>
              </div>
            </div>
          </div>

          {/* Right Featured Facility Showcase */}
          <div
            className="ind3-facilities-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="Featured manufacturing facility"
          >
            <div className="ind3-facilities-wedge" aria-hidden="true" />

            <div className="ind3-facilities-frame">
              {units.map((unit, index) => (
                <div
                  key={unit.id}
                  className={`ind3-facilities-slide${
                    index === activeIndex ? " is-active" : ""
                  }`}
                  aria-hidden={index !== activeIndex}
                >
                  <Image
                    src={unit.images[0].src}
                    alt={unit.images[0].alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 62vw"
                    priority={index === 0}
                  />
                </div>
              ))}

              <div className="ind3-facilities-scrim" aria-hidden="true" />

              <div className="ind3-facilities-counter" aria-live="polite">
                <span className="ind3-facilities-counter-current">{formattedIndex}</span>
                <span className="ind3-facilities-counter-total">/ {formattedTotal}</span>
              </div>

              <div
                className={`ind3-facilities-overlay${textVisible ? " is-visible" : ""}`}
                aria-live="polite"
              >
                <span className="ind3-facilities-unit-tag">
                  UNIT {formattedIndex}
                </span>
                <h3>{activeUnit.title}</h3>
                <p className="ind3-facilities-address">
                  <span className="ind3-facilities-pin" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <span>{activeUnit.location}</span>
                </p>
                <Link
                  href={activeUnit.ctaHref}
                  className="ind3-facilities-explore"
                  aria-label={`Explore ${activeUnit.title}`}
                >
                  <span>Explore Facility</span>
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Thumbnail Selector */}
        <div
          className="ind3-facilities-thumbs"
          role="tablist"
          aria-label="Select manufacturing facility"
        >
          {units.map((unit, index) => {
            const isActive = index === activeIndex;
            const num = String(index + 1).padStart(2, "0");
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ind3-facilities-thumb${isActive ? " is-active" : ""}`}
                onClick={() => selectUnit(index)}
              >
                <span className="ind3-facilities-thumb-num">{num}</span>
                <div className="ind3-facilities-thumb-media">
                  <Image
                    src={unit.images[0].src}
                    alt={unit.images[0].alt}
                    fill
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 25vw, 280px"
                  />
                </div>
                <span className="ind3-facilities-thumb-title">{unit.title}</span>
                <span className="ind3-facilities-thumb-city">
                  {extractCityLabel(unit.location)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Pagination Dots & Circular Prev/Next Controls */}
        <div className="ind3-facilities-controls">
          <div className="ind3-facilities-dots" aria-label="Facility pagination">
            {units.map((unit, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={unit.id}
                  type="button"
                  className={`ind3-facilities-dot${isActive ? " is-active" : ""}`}
                  aria-label={`View Unit ${String(index + 1).padStart(2, "0")}: ${unit.title}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectUnit(index)}
                />
              );
            })}
          </div>

          <div className="ind3-facilities-rule" aria-hidden="true" />

          <div className="ind3-facilities-arrows">
            <button
              type="button"
              className="ind3-facilities-arrow"
              onClick={handlePrev}
              aria-label="Previous manufacturing facility"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="ind3-facilities-arrow ind3-facilities-arrow--next"
              onClick={handleNext}
              aria-label="Next manufacturing facility"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
