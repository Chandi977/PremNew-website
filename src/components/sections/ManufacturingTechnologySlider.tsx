"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { type TechnologySlide, technologySlides } from "./data";

export function ManufacturingTechnologySlider() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const slideCount = technologySlides.length;
  const visibleCount = 3;

  const maxIndex = Math.max(0, slideCount - visibleCount);

  const goTo = useCallback((next: number) => {
    setIndex((prev) => Math.min(Math.max(0, next), maxIndex));
  }, [maxIndex]);

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const translateX = containerRef.current ? -index * (100 / visibleCount) : 0;

  return (
    <section className="infra-section infra-technology" aria-labelledby="infra-technology-title">
      <div className="infra-container">
        <div className="infra-section-head">
          <h2 id="infra-technology-title">Technology That Drives Manufacturing Excellence</h2>
          <div className="infra-heading-rule" aria-hidden="true" />
          <p>
            Our specialised machinery, integrated production systems and engineering
            infrastructure support manufacturing precision, operational efficiency and
            consistent product quality.
          </p>
        </div>
        <div className="infra-technology-slider-wrap">
          <div
            ref={containerRef}
            className="infra-technology-slider-container"
            onWheel={(e) => {
              if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                e.preventDefault();
                goTo(index + Math.sign(e.deltaX));
              }
            }}
          >
            <div
              ref={trackRef}
              className="infra-technology-slider-track"
              style={{
                transform: `translateX(${translateX}%)`,
                width: `${slideCount * (100 / visibleCount)}%`,
              }}
            >
              {technologySlides.map((slide) => (
                <div
                  key={slide.id}
                  className="infra-technology-slide"
                  style={{ flex: `0 0 ${100 / visibleCount}%` }}
                >
                  <div className="infra-technology-media">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="infra-technology-copy">
                    <h3>{slide.title}</h3>
                    <p>{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {slideCount > visibleCount && (
            <>
              <button
                className="infra-tech-nav infra-tech-prev"
                disabled={index <= 0}
                onClick={prev}
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} strokeWidth={2} />
              </button>
              <button
                className="infra-tech-nav infra-tech-next"
                disabled={index >= maxIndex}
                onClick={next}
                aria-label="Next slide"
              >
                <ChevronRight size={20} strokeWidth={2} />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
