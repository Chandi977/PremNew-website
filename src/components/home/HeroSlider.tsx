/**
 * Hero Slider — Cinematic but professional image crossfade transitions
 * for the homepage hero featuring Packaging, Injection Moulding and Sheet Metal.
 *
 * Design goals:
 * - Smooth image crossfade transitions between slides
 * - Optional angled image-mask reveal matching brand geometry
 * - Coordinate red/navy diagonal accent with image animation
 * - Subtle heading line-by-line masked vertical transition
 * - Fade-in supporting content after heading
 * - CTA buttons with minimal upward movement
 * - Slider progress indicator animation
 * - 6-7 seconds per automatic slide
 * - Pause autoplay on user interaction
 * - Accessible playback controls
 * - Respect prefers-reduced-motion
 */

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";
import { motionTokens } from "@/components/motion/motion-tokens";
import { prefersReducedMotion } from "@/components/motion/animation-utils";

interface Slide {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  ctaTitle?: string;
  ctaHref?: string;
}

interface HeroSliderProps {
  slides: Slide[];
  autoplay?: boolean;
  interval?: number; // ms between slides
  className?: string;
}

const DEFAULT_INTERVAL = 7000; // 7 seconds
const FADE_DURATION = 1200;
const SLIDE_TRANSITION = 800;

/**
 * HeroSlider — Enhanced carousel with cinematic crossfade transitions.
 * Preserves existing slide content and structure.
 */
export function HeroSlider({
  slides,
  autoplay = true,
  interval = DEFAULT_INTERVAL,
  className,
}: HeroSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMouseOver, setMouseOver] = useState(false);
  const [progress, setProgress] = useState(1); // 0 to 1
  const progressRef = useRef(1);
  const mouseRef = useRef(false);

  // Check reduced motion
  const isReduced = prefersReducedMotion.current;

  // Auto-advance interval
  useEffect(() => {
    if (isReduced || !autoplay) {
      setProgress(1);
      return;
    }

    const id = setInterval(() => {
      setActiveSlide((i) => (i + 1) % slides.length);
    }, interval);

    return () => clearInterval(id);
  }, [autoplay, interval, isReduced, slides.length]);

  // Progress animation — reset when slide changes
  useEffect(() => {
    setProgress(0);
    progressRef.current = 0;

    const animateProgress = () => {
      if (progressRef.current >= 1) return;
      progressRef.current += 0.01;
      setProgress(progressRef.current);
      requestAnimationFrame(animateProgress);
    };

    animateProgress();

    return () => {
      clearInterval(undefined);
    };
  }, [activeSlide]);

  // Pause autoplay on mouse over
  useEffect(() => {
    const handleMouseEnter = () => setMouseOver(true);
    const handleMouseLeave = () => setMouseOver(false);

    const container = document.querySelector(
      `.hero-slider${className ? "." + className : ""}`
    ) as HTMLElement;
    if (container) {
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [isReduced]);

  // Click navigation
  const nextSlide = useCallback(() => {
    setActiveSlide((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveSlide((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    const container = document.querySelector(
      `.hero-slider${className ? "." + className : ""}`
    ) as HTMLElement;
    if (container) {
      container.addEventListener("keydown", handleKeyDown);
      return () => container.removeEventListener("keydown", handleKeyDown);
    }
  }, [nextSlide, prevSlide]);

  const currentSlide = slides[activeSlide];

  // Slide navigation dots
  const dots = slides.map((_, index) => (
    <button
      key={index}
      type="button"
      className={`hero-dot${index === activeSlide ? " hero-dot--active" : ""}`}
      onClick={() => setActiveSlide(index)}
      aria-label={`Slide ${index + 1}`} />
  ));

  return (
    <div
      className={`hero-slider ${className}`} // Use data attribute for ref targeting
      role="region"
      aria-label="Main hero carousel"
    >
      {/* Slide content with crossfade */}
      <div
        className="hero-slider__slides"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {slides.map((slide, idx) => (
          <motion.div
            key={slide.id}
            whileHover={isReduced ? undefined : { opacity: 0.8 }}
            whileTap={isReduced ? undefined : { scale: 0.98 }}
            transition={{
              duration: FADE_DURATION / 1000,
              ease: motionTokens.easing.standard,
            }}
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              opacity: idx === activeSlide ? 1 : 0,
            }}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              className="hero-slider__image"
              loading="eager"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                transition: `opacity ${FADE_DURATION}ms ease ${motionTokens.easing.standard}`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Hero content overlay */}
      <div
        className="hero-slider__content"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          zIndex: 10,
        }}
      >
        <motion.h1
          className="hero-slider__heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: motionTokens.duration.content / 1000,
            delay: motionTokens.delay.stagger / 1000,
            ease: motionTokens.easing.standard,
          }}
        >
          {currentSlide.title}
        </motion.h1>

        <motion.p
          className="hero-slider__subheading"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: motionTokens.duration.fast / 1000,
            delay: motionTokens.delay.stagger / 1000 + 0.1,
            ease: motionTokens.easing.standard,
          }}
        >
          {currentSlide.description}
        </motion.p>

        <div
          className="hero-slider__cta"
          style={{
            marginTop: motionTokens.duration.content / 1000,
            opacity: 0,
            transition: {
              duration: motionTokens.duration.micro / 1000,
              delay: motionTokens.delay.stagger / 1000 + 0.2,
              ease: motionTokens.easing.standard,
            } as any,
          }}
        >
          <Link
            href={currentSlide.ctaHref || "/contact"}
            className="hero-slider__cta-link"
          >
            {currentSlide.ctaTitle || "Contact Us"}
          </Link>
        </div>
      </div>

      {/* Navy diagonal accent coordinated with hero */}
      <motion.div
        className="hero-slider__accent"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "var(--accent, #d4141a)",
          opacity: 0.08,
          transform: "rotate(45deg)",
          transition: {
            duration: motionTokens.duration.fast / 1000,
            ease: motionTokens.easing.standard,
          } as any,
        }}
      />

      {/* Slider navigation controls */}
      <div
        className="hero-slider__nav"
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          padding: "0 24px",
          pointerEvents: "auto",
          zIndex: 20,
        }}
      >
        <button
          className="hero-slider__nav-prev"
          onClick={prevSlide}
          disabled={activeSlide === 0}
          aria-label="Previous slide"
        >
          ←
        </button>
        <button
          className="hero-slider__nav-next"
          onClick={nextSlide}
          disabled={activeSlide === slides.length - 1}
          aria-label="Next slide"
        >
          →
        </button>
      </div>

      {/* Progress indicator */}
      <div
        className="hero-slider__progress"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: `${progress * 100}%`,
          height: "2px",
          background: "var(--accent, #d4141a)",
          transition: `width ${progress}ms ease ${motionTokens.easing.standard}`,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />

      {/* Dots navigation */}
      <div
        className="hero-slider__dots"
        style={{
          position: "absolute",
          bottom: "12px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          pointerEvents: "auto",
          zIndex: 20,
        }}
      >
        {dots}
      </div>

      {/* Autoplay pause indicator (accessible) */}
      {!isReduced && !isMouseOver && (
        <div
          className="hero-slider__autoplay-indicator"
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            background: "rgba(179, 63, 18, 0.15)",
            border: "1px solid var(--accent, #d4141a)",
            borderRadius: "4px",
            padding: "4px 8px",
            fontFamily: "Rubik, Arial, sans-serif",
            fontSize: "11px",
            fontWeight: "700",
            color: "var(--accent, #d4141a)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Autoplay
        </div>
      )}

      {/* Manual controls when paused */}
      {isMouseOver && !isReduced && (
        <div
          className="hero-slider__manual-controls"
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          <button
            className="hero-slider__btn"
            onClick={prevSlide}
            aria-label="Previous slide"
            title="Previous slide"
          >
            ←
          </button>
          <button
            className="hero-slider__btn"
            onClick={nextSlide}
            aria-label="Next slide"
            title="Next slide"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * HeroSlideItem — Individual slide item (kept for reference/backward compatibility).
 * Uses the shared HeroSlider component instead.
 */

interface HeroSlideItemProps {
  slide: Slide;
  index: number;
  active: boolean;
  onSelect: () => void;
}

export function HeroSlideItem({
  slide,
  index,
  active,
  onSelect,
}: HeroSlideItemProps) {
  return (
    <motion.div
      key={slide.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: motionTokens.duration.content / 1000,
        delay: index * motionTokens.delay.stagger / 1000,
        ease: motionTokens.easing.standard,
      }}
      className={`hero-slide-item${active ? " hero-slide-item--active" : ""}`}
    >
      <Image
        src={slide.image}
        alt={slide.imageAlt}
        fill
        className="hero-slide-item__image"
        style={{
          transition: `transform ${motionTokens.duration.fast / 1000} ease ${motionTokens.easing.standard}`,
          willChange: "transform",
        }}
      />
      <div className="hero-slide-item__content">
        <h3 className="hero-slide-item__title">{slide.title}</h3>
        <p className="hero-slide-item__description">{slide.description}</p>
      </div>
    </motion.div>
  );
}