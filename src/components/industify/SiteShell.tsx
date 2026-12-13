"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";

import { AutoReveal } from "./AutoReveal";
import { GlobalFirstFoldSync } from "./GlobalFirstFoldSync";
import { IndustifyFooter } from "./SiteFooter";
import { IndustifyHeader } from "./SiteHeader";

const legacyScripts = ["jquery.js", "justified.js", "waypoints.js", "countto.js", "magnific-popup.js", "kenburnsy.js", "isotope.js", "lightgallery.js", "swiper.js", "parallax.js", "owl-carousel.js", "init.js"] as const;
const scriptVersion = "ver=7";

// Legacy scripts must load in dependency order:
// 1. jquery.js first (every plugin depends on it)
// 2. jQuery plugins (any order among themselves)
// 3. swiper.js (standalone, but init.js depends on it)
// 4. init.js last (depends on jquery + swiper)
const jqueryPlugins = [
  "justified.js",
  "waypoints.js",
  "countto.js",
  "magnific-popup.js",
  "kenburnsy.js",
  "isotope.js",
  "lightgallery.js",
  "parallax.js",
  "owl-carousel.js",
];

const orderedScripts = [
  "jquery.js",
  ...jqueryPlugins,
  "swiper.js",
  "init.js",
].filter(
  (src): src is (typeof legacyScripts)[number] =>
    legacyScripts.includes(src as (typeof legacyScripts)[number]),
);

let legacyScriptsPromise: Promise<void> | null = null;

/** Inject a single script tag and resolve when it has finished loading. */
function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = `/js/${src}?${scriptVersion}`;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load legacy script: ${src}`));
    document.head.appendChild(el);
  });
}

/** Load every legacy script strictly one after another so dependency order holds. */
function loadLegacyScriptsInOrder() {
  if (!legacyScriptsPromise) {
    legacyScriptsPromise = (async () => {
      for (const src of orderedScripts) {
        await loadScript(src);
      }
    })();
  }

  return legacyScriptsPromise;
}

function muteVideoElement(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.setAttribute("muted", "");
  video.playsInline = true;
}

function playActiveHomeVideos() {
  const allHomeVideos = document.querySelectorAll<HTMLVideoElement>(
    ".industify_slider_alpha video, main video",
  );
  allHomeVideos.forEach(muteVideoElement);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const activeVideos = document.querySelectorAll<HTMLVideoElement>(
    ".industify_slider_alpha .swiper-slide-active .slider-media",
  );
  const activeSet = new Set(activeVideos);

  if (activeVideos.length > 0) {
    document
      .querySelectorAll<HTMLVideoElement>(".industify_slider_alpha .slider-media")
      .forEach((video) => {
        if (!activeSet.has(video) && !video.paused) {
          video.pause();
        }
      });
  }

  const videos = activeVideos.length
    ? activeVideos
    : document.querySelectorAll<HTMLVideoElement>(
        ".industify_slider_alpha .swiper-slide:first-child .slider-media",
      );

  videos.forEach((video) => {
    if (video.preload === "none") {
      video.preload = "metadata";
    }
    muteVideoElement(video);
    if (video.paused) {
      void video.play().catch(() => {
        // The poster remains a valid fallback if the browser blocks autoplay.
      });
    }
  });
}

function resumeHomeHeroMedia() {
  window.dispatchEvent(new Event("industify:route-ready"));
  playActiveHomeVideos();
}

export default function IndustifySiteShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [legacyScriptsLoaded, setLegacyScriptsLoaded] = useState(false);

  useLayoutEffect(() => {
    if (window.location.hash) return;

    const scrollToTop = () =>
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    scrollToTop();
    const frame = window.requestAnimationFrame(scrollToTop);

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    loadLegacyScriptsInOrder()
      .then(() => {
        if (!cancelled) setLegacyScriptsLoaded(true);
      })
      .catch((error) => {
        // Keep rendering the page even if a legacy asset fails; surface the error
        // for debugging but do not break the shell.
        console.warn("[IndustifySiteShell] legacy script load error:", error);
        if (!cancelled) setLegacyScriptsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!legacyScriptsLoaded || pathname !== "/") return;

    let mediaFrame = 0;
    const routeFrame = window.requestAnimationFrame(() => {
      mediaFrame = window.requestAnimationFrame(resumeHomeHeroMedia);
    });

    const handlePageShow = () => resumeHomeHeroMedia();
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") resumeHomeHeroMedia();
    };

    window.addEventListener("pageshow", handlePageShow);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const sliderWrapper = document.querySelector(
      ".industify_slider_alpha .swiper-wrapper",
    );
    const slideObserver =
      sliderWrapper && typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            playActiveHomeVideos();
          })
        : null;
    if (sliderWrapper && slideObserver) {
      slideObserver.observe(sliderWrapper, {
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    return () => {
      window.cancelAnimationFrame(routeFrame);
      window.cancelAnimationFrame(mediaFrame);
      window.removeEventListener("pageshow", handlePageShow);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      slideObserver?.disconnect();
    };
  }, [legacyScriptsLoaded, pathname]);

  return (
    <>
      <link rel="preload" as="style" href="/css/base.css?ver=3" />
      <link rel="preload" as="style" href="/css/style.css?ver=3" />
      <link type="text/css" rel="stylesheet" href="/css/industify-shell.css" />
      {/* Legacy scripts are injected sequentially above (jquery → plugins → swiper → init).
          Once they have finished loading the legacy markup is safe to hydrate. */}
      <div className="industify_fn_wrapper_all">
        <AutoReveal />
        <GlobalFirstFoldSync />
        <IndustifyHeader />
        <div className="industify_fn_wrapper">
          <div className="industify-next-body" data-nav-skin="transdark">
            {children}
          </div>
        </div>
        <IndustifyFooter />
      </div>
    </>
  );
}
