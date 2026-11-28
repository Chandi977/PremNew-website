"use client";

import { useEffect, useState } from "react";

import { siteConfig } from "@/lib/site";

import { IndustifyFooter } from "./SiteFooter";
import { IndustifyHeader } from "./SiteHeader";

const { stylesheets, scripts: legacyScripts, scriptVersion } = siteConfig.legacyShell;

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
async function loadLegacyScriptsInOrder() {
  for (const src of orderedScripts) {
    await loadScript(src);
  }
}

export default function IndustifySiteShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [legacyScriptsLoaded, setLegacyScriptsLoaded] = useState(false);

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

  return (
    <>
      {stylesheets.map((href) => (
        <link key={href} type="text/css" rel="stylesheet" href={href} />
      ))}
      {/* Legacy scripts are injected sequentially above (jquery → plugins → swiper → init).
          Once they have finished loading the legacy markup is safe to hydrate. */}
      <div className="industify_fn_wrapper_all">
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
