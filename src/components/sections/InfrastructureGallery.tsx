"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";

import { infrastructureGallery } from "./data";

export function InfrastructureGallery() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const closeLightbox = () => setOpen(false);
  const next = () => setActiveIndex((i) => (i + 1) % infrastructureGallery.length);
  const prev = () =>
    setActiveIndex((i) => (i - 1 + infrastructureGallery.length) % infrastructureGallery.length);

  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    },
    [closeLightbox, next, prev],
  );

  return (
    <>
      <section
        className="infra-section infra-gallery"
        aria-labelledby="infra-gallery-title"
      >
        <div className="infra-container">
          <div className="infra-section-head">
            <h2 id="infra-gallery-title">Inside Our Manufacturing Facilities</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
          </div>
          <div className="infra-gallery-grid">
            {infrastructureGallery.map((item, i) => (
              <div
                key={item.id}
                className={`infra-gallery-cell ${i === 0 || i === 6 ? "is-large" : i === 12 ? "is-wide" : ""}`}
              >
                <button
                  type="button"
                  className="infra-gallery-link"
                  onClick={() => openLightbox(i)}
                  aria-label={`View ${item.alt}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    className="infra-image infra-gallery-image"
                    loading="lazy"
                  />
                  <span className="infra-gallery-category">{item.category}</span>
                </button>
              </div>
            ))}
          </div>
          <Link href="#contact" className="infra-gallery-view-all">
            View full gallery<span aria-hidden="true"> →</span>
          </Link>
        </div>
      </section>

      {open && (
        <div
          className="infra-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
          onKeyDown={handleKey}
        >
          <div className="infra-lightbox-backdrop" onClick={closeLightbox} />
          <div className="infra-lightbox-panel">
            <button
              type="button"
              className="infra-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={24} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="infra-lightbox-nav infra-lightbox-prev"
              onClick={prev}
              aria-label="Previous image"
            >
              <ChevronLeft size={24} strokeWidth={2} />
            </button>
            <div className="infra-lightbox-media">
              <Image
                src={infrastructureGallery[activeIndex].src}
                alt={infrastructureGallery[activeIndex].alt}
                fill
                sizes="100vw"
                className="infra-image infra-lightbox-image"
                priority
              />
            </div>
            <button
              type="button"
              className="infra-lightbox-nav infra-lightbox-next"
              onClick={next}
              aria-label="Next image"
            >
              <ChevronRight size={24} strokeWidth={2} />
            </button>
            <div className="infra-lightbox-copy">
              <p className="infra-lightbox-category">
                {infrastructureGallery[activeIndex].category}
              </p>
              <p className="infra-lightbox-caption">
                {infrastructureGallery[activeIndex].alt}
              </p>
              <p className="infra-lightbox-counter">
                {activeIndex + 1} / {infrastructureGallery.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
