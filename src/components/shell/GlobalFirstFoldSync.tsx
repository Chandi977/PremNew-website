"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const HERO_SELECTORS = [
  ".industify_slider_alpha",
  ".sus-banner",
  ".pm-capability-hero",
  ".about-hero-fold .fn_cs_hero_header",
  ".oj-hero",
  ".gi-hero",
  ".locations-hero",
  ".clients-hero",
  ".pm-product-hero",
  ".pkg-hero",
  ".products-page-hero",
  ".business-detail-hero",
  ".infra-hero",
  ".infrastructure-hero",
  ".quality-hero",
  ".rd-hero",
  ".industries-hero",
  ".pdf-info-hero",
  ".contact-hero",
  ".sheetmetal-landing .hero",
  ".im-hero",
  ".fn_cs_hero_header",
  ".industify_fn_pagetitle",
];

function findFirstFoldHero(): HTMLElement | null {
  for (const selector of HERO_SELECTORS) {
    const match = document.querySelector<HTMLElement>(selector);
    if (match) return match;
  }

  // Fallback for custom landing pages (e.g. Sheet Metal, Injection Moulding, What's New)
  const h1 = document.querySelector<HTMLElement>("h1");
  if (!h1) return null;
  const candidate = h1.closest<HTMLElement>("section, header");
  if (
    candidate &&
    !candidate.classList.contains("intro-shell") &&
    !candidate.closest(".pm-404-page")
  ) {
    return candidate;
  }
  return null;
}

const BREADCRUMB_SELECTOR =
  'nav[aria-label="Breadcrumb"], .industify_fn_breadcrumbs';

function findBreadcrumbForHero(hero: HTMLElement): HTMLElement | null {
  const breadcrumbs = Array.from(
    document.querySelectorAll<HTMLElement>(BREADCRUMB_SELECTOR),
  ).filter((breadcrumb) => !breadcrumb.closest(".pm-global-hero-breadcrumb-layer"));

  const nestedBreadcrumb = breadcrumbs.find((breadcrumb) =>
    hero.contains(breadcrumb),
  );
  if (nestedBreadcrumb) return nestedBreadcrumb;

  const heroTop = hero.getBoundingClientRect().top + window.scrollY;
  return (
    breadcrumbs
      .filter((breadcrumb) => {
        const rect = breadcrumb.getBoundingClientRect();
        const breadcrumbBottom = rect.bottom + window.scrollY;
        return rect.height > 0 && breadcrumbBottom <= heroTop + 8;
      })
      .sort((a, b) => {
        const aBottom = a.getBoundingClientRect().bottom + window.scrollY;
        const bBottom = b.getBoundingClientRect().bottom + window.scrollY;
        return bBottom - aBottom;
      })[0] ?? null
  );
}

function findBreadcrumbSources(hero: HTMLElement): HTMLElement[] {
  const heroTop = hero.getBoundingClientRect().top + window.scrollY;

  return Array.from(
    document.querySelectorAll<HTMLElement>(BREADCRUMB_SELECTOR),
  ).filter((breadcrumb) => {
    if (breadcrumb.closest(".pm-global-hero-breadcrumb-layer")) return false;
    if (hero.contains(breadcrumb)) return true;

    const rect = breadcrumb.getBoundingClientRect();
    const breadcrumbBottom = rect.bottom + window.scrollY;
    return rect.height > 0 && breadcrumbBottom <= heroTop + 8;
  });
}

function removeDuplicateIds(root: HTMLElement) {
  root.removeAttribute("id");
  root.querySelectorAll<HTMLElement>("[id]").forEach((element) => {
    element.removeAttribute("id");
  });
}

/**
 * Global mandatory rule controller:
 * Measures the exact rendered offset above the active hero, places the route's existing
 * breadcrumb at the hero's lower-left edge, and applies `.pm-global-first-fold` +
 * `--pm-global-hero-offset` so `Header + Hero = 100dvh` on every route.
 */
export function GlobalFirstFoldSync() {
  const pathname = usePathname();

  useEffect(() => {
    const hero = findFirstFoldHero();
    if (!hero) return;

    const breadcrumb = findBreadcrumbForHero(hero);
    const breadcrumbSources = findBreadcrumbSources(hero);
    const breadcrumbSourceStates = breadcrumbSources.map((source) => ({
      source,
      wasInsideHero: hero.contains(source),
      wasHidden: source.hasAttribute("hidden"),
      ariaHidden: source.getAttribute("aria-hidden"),
      visibility: source.style.visibility,
    }));
    let breadcrumbLayer: HTMLDivElement | null = null;

    if (breadcrumb) {
      const breadcrumbClone = breadcrumb.cloneNode(true) as HTMLElement;
      removeDuplicateIds(breadcrumbClone);
      breadcrumbClone.removeAttribute("hidden");
      breadcrumbClone.removeAttribute("inert");
      breadcrumbClone.removeAttribute("aria-hidden");
      breadcrumbClone.setAttribute("data-pm-global-breadcrumb-clone", "true");

      breadcrumbLayer = document.createElement("div");
      breadcrumbLayer.className = "pm-global-hero-breadcrumb-layer";
      breadcrumbLayer.appendChild(breadcrumbClone);
      hero.appendChild(breadcrumbLayer);

      breadcrumbSourceStates.forEach(({ source, wasInsideHero }) => {
        if (wasInsideHero) {
          source.style.visibility = "hidden";
          source.setAttribute("aria-hidden", "true");
        } else {
          source.setAttribute("hidden", "");
        }
      });
    }

    hero.classList.add("pm-global-first-fold");

    const syncOffset = () => {
      const rect = hero.getBoundingClientRect();
      const transform = getComputedStyle(hero).transform;
      const translateY =
        transform && transform !== "none"
          ? new DOMMatrixReadOnly(transform).m42
          : 0;
      const docTop = Math.round(rect.top - translateY + window.scrollY);
      if (docTop >= 0 && docTop < window.innerHeight) {
        hero.style.setProperty("--pm-global-hero-offset", `${docTop}px`);
        hero.style.setProperty("--pm-hero-offset", `${docTop}px`);
      }
    };

    syncOffset();
    const rafId = requestAnimationFrame(syncOffset);
    const t1 = window.setTimeout(syncOffset, 120);
    const t2 = window.setTimeout(syncOffset, 350);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncOffset)
        : null;

    const header = document.querySelector(".industify_fn_header");
    const mobileHeader = document.querySelector(".industify_fn_mobilemenu_wrap");
    if (ro) {
      if (header) ro.observe(header);
      if (mobileHeader) ro.observe(mobileHeader);
      if (hero.previousElementSibling) ro.observe(hero.previousElementSibling);
      if (hero.parentElement) ro.observe(hero.parentElement);
    }

    window.addEventListener("resize", syncOffset, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(syncOffset).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      ro?.disconnect();
      window.removeEventListener("resize", syncOffset);
      hero.classList.remove("pm-global-first-fold");
      hero.style.removeProperty("--pm-global-hero-offset");
      breadcrumbLayer?.remove();

      breadcrumbSourceStates.forEach(
        ({ source, wasHidden, ariaHidden, visibility }) => {
          source.style.visibility = visibility;
          if (!wasHidden) source.removeAttribute("hidden");
          if (ariaHidden === null) {
            source.removeAttribute("aria-hidden");
          } else {
            source.setAttribute("aria-hidden", ariaHidden);
          }
        },
      );
    };
  }, [pathname]);

  return null;
}
