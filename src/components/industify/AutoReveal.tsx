"use client";

/**
 * Site-wide scroll reveal engine.
 *
 * One Intersection Observer animates every section, card, heading, paragraph,
 * image and CTA below the first fold on every page, so individual pages do not
 * need their own reveal wrappers. It deliberately stays out of the way of
 * elements that already animate (Framer Motion, `.pm-reveal`, CSS keyframes,
 * sliders, sticky/fixed UI, and hero blocks) so no element is ever driven by two engines.
 *
 * - Easing: cubic-bezier(0.22, 1, 0.36, 1) (approved motion token)
 * - Stagger: 45ms per item (UI/UX Pro Max §7 stagger-sequence)
 * - Content above the fold on load is never hidden (no flash, no LCP delay)
 * - Fully disabled for `prefers-reduced-motion: reduce`
 * - Content added later (tabs, "load more", accordions) fades in as well
 * - All reveal classes are removed once finished, so hover transforms keep working
 */

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import "./auto-reveal.css";

const ROOT_SELECTOR = ".industify-next-body, footer";

/** Cards and repeated items animate as one unit with a stagger. */
const CARD_SELECTOR = "article, figure, li, blockquote, form, table";
const CARD_CLASS_PATTERN =
  /(^|[-_])(card|item|tile|box|col|feature|stat|step|panel|block|cell|member|logo|award|milestone|test)$/i;

/** Standalone text, CTA and media elements. */
const TEXT_SELECTOR =
  "h1, h2, h3, h4, h5, h6, p, ul, ol, dl, a[class], button[class], img, video, picture, iframe";

/** Never touch anything inside these. */
const EXCLUDE_SELECTOR = [
  "header",
  "dialog",
  "[role='dialog']",
  "[data-no-reveal]",
  "[aria-live]",
  ".pm-reveal",
  ".pm-motion-ready",
  ".swiper",
  ".owl-carousel",
  ".isotope",
  ".slick-slider",
  ".justified-gallery",
  ".leaflet-container",
  "[class*='marquee']",
  "[class*='ticker']",
  ".sub-menu",
  ".industify_fn_header",
  ".industify_fn_mobilemenu_wrap",
  ".pm-hero-fold",
  ".fn_cs_hero_header",
].join(",");

/** Framer Motion and other JS engines leave inline opacity/transform styles. */
const INLINE_MOTION_SELECTOR = "[style*='opacity'], [style*='transform']";

/** UI/UX Pro Max §7: stagger 30–50ms per item for crisp, responsive cadence. */
const STAGGER_MS = 45;
const MAX_STAGGER_STEPS = 7;
const CLEANUP_MS = 920;

type Variant = "up" | "card" | "zoom" | "fade" | "left" | "right";

function hasCardClass(el: Element) {
  for (const token of Array.from(el.classList)) {
    if (CARD_CLASS_PATTERN.test(token)) return true;
  }
  return false;
}

function isCardLike(el: Element) {
  return el.matches(CARD_SELECTOR) || hasCardClass(el);
}

function isMedia(el: Element) {
  if (el.matches("img, video, picture, iframe, figure")) return true;
  const children = el.children;
  return (
    children.length === 1 &&
    children[0].matches("img, video, picture") &&
    (el.textContent ?? "").trim() === ""
  );
}

/** Media elements are animated through their wrapper when the wrapper only holds them. */
function resolveMediaTarget(el: Element, root: Element): Element {
  const parent = el.parentElement;
  if (
    parent &&
    parent !== root &&
    !parent.matches("section, main, body") &&
    parent.children.length === 1 &&
    (parent.textContent ?? "").trim() === ""
  ) {
    return parent;
  }
  return el;
}

function isEligible(el: Element, viewportHeight: number) {
  if (!(el instanceof HTMLElement)) return false;
  if (el.dataset.arDone === "1" || el.dataset.arState) return false;
  if (el.closest(EXCLUDE_SELECTOR)) return false;
  if (el.closest(INLINE_MOTION_SELECTOR)) return false;

  // Large layout containers (page wrappers, whole sections) are never animated as a unit.
  if (el.querySelector("section, h1")) return false;

  const rect = el.getBoundingClientRect();
  if (rect.width < 4 || rect.height < 4) return false;
  if (rect.height > viewportHeight * 1.25) return false;

  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  if (Number.parseFloat(style.opacity) < 0.95) return false;
  if (style.position === "fixed" || style.position === "sticky") return false;
  if (style.transform !== "none") return false;
  if (style.animationName && style.animationName !== "none") return false;

  return true;
}

function pickVariant(el: Element): Variant {
  const style = window.getComputedStyle(el);
  if (style.position === "absolute") return "fade";
  if (isMedia(el)) return "zoom";
  if (isCardLike(el)) return "card";
  return "up";
}

/**
 * Two side-by-side siblings (image + copy splits) slide in from opposite sides.
 */
function applySplitDirection(targets: HTMLElement[]) {
  const byParent = new Map<Element, HTMLElement[]>();
  for (const el of targets) {
    const parent = el.parentElement;
    if (!parent) continue;
    const list = byParent.get(parent) ?? [];
    list.push(el);
    byParent.set(parent, list);
  }

  byParent.forEach((list, parent) => {
    if (list.length !== 2 || parent.children.length !== 2) return;
    const [a, b] = list;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    const sideBySide = Math.abs(ra.top - rb.top) < 40 && ra.right <= rb.left + 4;
    if (!sideBySide) return;
    if (a.dataset.arVariant !== "fade") a.dataset.arVariant = "left";
    if (b.dataset.arVariant !== "fade") b.dataset.arVariant = "right";
  });
}

function collectTargets(roots: Element[], onlyBelowFold: boolean): HTMLElement[] {
  const viewportHeight = window.innerHeight;
  const candidates = new Set<HTMLElement>();

  for (const root of roots) {
    root.querySelectorAll(`${CARD_SELECTOR}, [class]`).forEach((el) => {
      if (isCardLike(el) && el instanceof HTMLElement) candidates.add(el);
    });
    root.querySelectorAll(TEXT_SELECTOR).forEach((el) => {
      const target = el.matches("img, video, picture, iframe")
        ? resolveMediaTarget(el, root)
        : el;
      if (target instanceof HTMLElement) candidates.add(target);
    });
  }

  const eligible = Array.from(candidates).filter((el) => {
    if (!isEligible(el, viewportHeight)) return false;
    if (onlyBelowFold) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.92) return false;
    }
    return true;
  });

  // Keep only the outermost element of any nested chain so nothing double-animates.
  const eligibleSet = new Set(eligible);
  const outermost = eligible.filter((el) => {
    let parent = el.parentElement;
    while (parent) {
      if (eligibleSet.has(parent)) return false;
      parent = parent.parentElement;
    }
    return true;
  });

  for (const el of outermost) {
    el.dataset.arVariant = pickVariant(el);
  }
  applySplitDirection(outermost);

  return outermost;
}

function finish(el: HTMLElement) {
  delete el.dataset.arState;
  delete el.dataset.arVariant;
  el.style.removeProperty("--ar-delay");
  el.dataset.arDone = "1";
}

function reveal(el: HTMLElement, delayMs: number) {
  el.style.setProperty("--ar-delay", `${delayMs}ms`);
  el.dataset.arState = "in";
  window.setTimeout(() => finish(el), CLEANUP_MS + delayMs);
}

export function AutoReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const pending = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return ra.top - rb.top || ra.left - rb.left;
          });

        visible.forEach((el, index) => {
          observer.unobserve(el);
          pending.delete(el);
          reveal(el, Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const arm = (targets: HTMLElement[]) => {
      for (const el of targets) {
        el.dataset.arState = "pending";
        pending.add(el);
        observer.observe(el);
      }
    };

    const getRoots = () => Array.from(document.querySelectorAll(ROOT_SELECTOR));

    const flushAboveOrInView = () => {
      const vh = window.innerHeight;
      pending.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          observer.unobserve(el);
          pending.delete(el);
          reveal(el, 0);
        }
      });
    };

    const handleHashChange = () => {
      window.setTimeout(flushAboveOrInView, 80);
    };

    const handlePageShow = () => {
      flushAboveOrInView();
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("pageshow", handlePageShow);

    let mutationObserver: MutationObserver | null = null;
    let mutationFrame = 0;
    const addedNodes = new Set<Element>();

    // Wait for the route's content and legacy markup to settle before scanning.
    const startTimer = window.setTimeout(() => {
      arm(collectTargets(getRoots(), true));

      mutationObserver = new MutationObserver((records) => {
        for (const record of records) {
          record.addedNodes.forEach((node) => {
            if (node instanceof Element) addedNodes.add(node);
          });
        }
        if (mutationFrame) return;
        // Runs before the next paint, so newly inserted content never flashes.
        mutationFrame = window.requestAnimationFrame(() => {
          mutationFrame = 0;
          const nodes = Array.from(addedNodes).filter((node) => node.isConnected);
          addedNodes.clear();
          if (nodes.length === 0 || nodes.length > 60) return;
          const wrappers = nodes.filter(
            (node) => !node.closest(EXCLUDE_SELECTOR) && node.parentElement,
          );
          if (wrappers.length === 0) return;
          arm(collectTargets(wrappers.map((n) => n.parentElement as Element), false));
        });
      });

      getRoots().forEach((root) =>
        mutationObserver?.observe(root, { childList: true, subtree: true }),
      );
    }, 160);

    return () => {
      window.clearTimeout(startTimer);
      if (mutationFrame) window.cancelAnimationFrame(mutationFrame);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("pageshow", handlePageShow);
      mutationObserver?.disconnect();
      observer.disconnect();
      // Never leave anything hidden when navigating away.
      pending.forEach((el) => finish(el));
      pending.clear();
    };
  }, [pathname]);

  return null;
}
