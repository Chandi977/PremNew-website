"use client";

import { useEffect } from "react";

/**
 * Runtime-only table-of-contents state. Article copy and links stay authored
 * explicitly in each route; this component only synchronizes aria-current.
 */
export default function BlogArticleObserver() {
  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>(".ba-section-block h2[id]"),
    );
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".ba-toc a[href^='#']"),
    );

    if (headings.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const setActive = (id: string) => {
      links.forEach((link) => {
        if (link.hash === `#${id}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    setActive(headings[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.find((entry) => entry.isIntersecting);
        if (active) setActive(active.target.id);
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  return null;
}
