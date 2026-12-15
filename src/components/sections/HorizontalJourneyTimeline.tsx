"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Milestone = {
  id: string;
  alphabet: string;
  year: string;
  description: string;
  position: "above" | "below";
  ringColour: string;
};

const milestones: Milestone[] = [
  {
    id: "1977",
    alphabet: "A",
    year: "1977",
    description:
      "Installation of the first foot-operated corrugation machine. Dabur India became our first client in 1978 — a relationship we continue to carry.",
    position: "above",
    ringColour: "#8ACB76",
  },
  {
    id: "2005",
    alphabet: "B",
    year: "2005",
    description:
      "Installation of the offset printing machine and establishment of the offset printing setup.",
    position: "below",
    ringColour: "#72AD45",
  },
  {
    id: "2006",
    alphabet: "C",
    year: "2006",
    description: "Automated corrugation line began.",
    position: "above",
    ringColour: "#269E98",
  },
  {
    id: "2006-2012",
    alphabet: "D",
    year: "2006–2012",
    description:
      "Phase of expansion, exploring technologies and advancements for the company.",
    position: "below",
    ringColour: "#3278AE",
  },
  {
    id: "2013",
    alphabet: "E",
    year: "2013",
    description:
      "A new manufacturing facility was launched in Greater Noida, Uttar Pradesh. Spread over 2 lakh sq. ft., the facility featured a state-of-the-art corrugated box manufacturing setup with machinery and technologies sourced from industry-leading innovators across the globe.",
    position: "above",
    ringColour: "#784488",
  },
  {
    id: "2017",
    alphabet: "F",
    year: "2017",
    description: "Introduction of rigid box manufacturing.",
    position: "below",
    ringColour: "#BD4540",
  },
  {
    id: "2019",
    alphabet: "G",
    year: "2019",
    description:
      "Started producing tailor-made flexible packaging solutions.",
    position: "above",
    ringColour: "#D94A8C",
  },
  {
    id: "2022-04",
    alphabet: "H",
    year: "April 2022",
    description:
      "We became a Limited Company. Limited by name, unlimited by abilities.",
    position: "below",
    ringColour: "#E47B43",
  },
  {
    id: "2022-06",
    alphabet: "I",
    year: "June 2022",
    description:
      "The paper coating division was established, initially focusing on the production of label stocks and specialty tapes.",
    position: "above",
    ringColour: "#E3AB43",
  },
];

const NODE_DIAMETER = 110;
const NODE_RADIUS = NODE_DIAMETER / 2;
const RING_THICKNESS = 10;
const STEM_HEIGHT = 55;
const DESC_WIDTH = 220;
const ITEM_SPACING = 220; // horizontal spacing between milestone centres

export function HorizontalJourneyTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [visibleCount, setVisibleCount] = useState(5);
  const [mounted, setMounted] = useState(false);

  // Calculate how many milestones fit in viewport
  const updateLayout = useCallback(() => {
    if (!viewportRef.current) return;
    const vw = viewportRef.current.clientWidth;
    const count = Math.max(1, Math.floor(vw / ITEM_SPACING));
    setVisibleCount(count);

    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - viewportRef.current.clientWidth;
    setCanScrollPrev(scrollLeft > 5);
    setCanScrollNext(scrollLeft < maxScroll - 5);
  }, [scrollLeft]);

  useEffect(() => {
    setMounted(true);
    updateLayout();
    const handleResize = () => updateLayout();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateLayout]);

  useEffect(() => {
    setCanScrollPrev(scrollLeft > 5);
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const maxScroll = track.scrollWidth - viewport.clientWidth;
    setCanScrollNext(scrollLeft < maxScroll - 5);
  }, [scrollLeft]);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      setScrollLeft(e.currentTarget.scrollLeft);
    },
    []
  );

  const scrollBy = useCallback(
    (delta: number) => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      viewport.scrollBy({ left: delta, behavior: "smooth" });
    },
    []
  );

  const scrollToStart = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTo({ left: 0, behavior: "smooth" });
  }, []);

  const scrollToEnd = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    viewport.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollBy(-ITEM_SPACING * visibleCount);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollBy(ITEM_SPACING * visibleCount);
      }
    },
    [scrollBy, visibleCount]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Build connected ribbon SVG path
  const ribbonPath = useMemo(() => {
    const points = milestones.map((_, i) => {
      const x = i * ITEM_SPACING + NODE_RADIUS;
      return { x, y: 50 };
    });
    const d = points
      .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `C ${p.x - 40} ${p.y}, ${p.x - 40} ${p.y}, ${p.x} ${p.y}`))
      .join(" ");
    return d;
  }, []);

  return (
    <section className="timeline-section">
      {/* Deep navy background with red gradient glow toward edges */}
      <div className="timeline-bg" />
      <div className="timeline-glow" />

      <div className="timeline-container">
        <h2 className="timeline-heading" id="journey-timeline">
          Manufacturing Journey
        </h2>

        <div className="timeline-slider" ref={viewportRef} onScroll={handleScroll}>
          <div className="timeline-track" ref={trackRef}>
            {milestones.map((ms, i) => {
              const x = i * ITEM_SPACING + NODE_RADIUS;
              const isAbove = ms.position === "above";
              return (
                <div
                  key={ms.id}
                  className={`milestone-item ${isAbove ? "above" : "below"}`}
                  style={{ left: `${x}px` }}
                >
                  {/* Alphabet marker */}
                  <div className="alphabet-marker">
                    <span>{ms.alphabet}</span>
                  </div>

                  {/* Large circular node with multicoloured ring */}
                  <div className="milestone-node" style={{ borderColor: ms.ringColour }}>
                    <div className="node-ring" style={{ borderColor: ms.ringColour }} />
                    <div className="node-centre" style={{ backgroundColor: ms.ringColour }} />
                  </div>

                  {/* Vertical stem */}
                  <div className="vertical-stem" />

                  {/* Year badge */}
                  <div className="year-badge">{ms.year}</div>

                  {/* Description box */}
                  <div
                    className={`description-box ${isAbove ? "above" : "below"}`}
                    style={{ width: DESC_WIDTH }}
                  >
                    {ms.description}
                  </div>

                  {/* Downward triangle indicator for above-positioned items */}
                  {isAbove && (
                    <div className="triangle-indicator" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Slider controls */}
        <div className="timeline-controls">
          <button
            className={`timeline-nav-btn prev ${canScrollPrev ? "" : "disabled"}`}
            onClick={() => scrollBy(-ITEM_SPACING * visibleCount)}
            disabled={!canScrollPrev}
            aria-label="Previous milestones"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="timeline-progress">
            {milestones.map((_, i) => (
              <button
                key={i}
                className={`timeline-dot ${i < visibleCount ? "active" : ""}`}
                onClick={() => {
                  const viewport = viewportRef.current;
                  if (!viewport) return;
                  viewport.scrollTo({ left: i * ITEM_SPACING, behavior: "smooth" });
                }}
                aria-label={`Go to milestone ${i + 1}`}
              />
            ))}
          </div>
          <button
            className={`timeline-nav-btn next ${canScrollNext ? "" : "disabled"}`}
            onClick={() => scrollBy(ITEM_SPACING * visibleCount)}
            disabled={!canScrollNext}
            aria-label="Next milestones"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Connected white ribbon SVG overlay */}
        <svg className="timeline-ribbon-svg" aria-hidden="true">
          <path
            className="timeline-ribbon"
            fill="none"
            stroke="#ffffff"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            d={ribbonPath}
          />
        </svg>
      </div>
    </section>
  );
}
