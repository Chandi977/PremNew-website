"use client";

import { useEffect } from "react";

import "@/styles/components/about-page.css";

type LegacyLightGalleryCollection = {
  data(name: string): unknown;
  each(callback: (index: number, element: HTMLElement) => void): void;
  lightGallery(options: Record<string, unknown>): void;
};

type LegacyJQuery = {
  (target: string | HTMLElement): LegacyLightGalleryCollection;
  fn?: { lightGallery?: unknown };
};

export function AboutLegacyBehavior() {
  useEffect(() => {
    let retries = 0;
    const maxRetries = 100;

    const tryInit = () => {
      const jquery = (window as unknown as { jQuery?: LegacyJQuery }).jQuery;
      if (typeof jquery === "function" && jquery.fn?.lightGallery) {
        jquery(".fn_cs_lightgallery").each((_index, element) => {
          const collection = jquery(element);
          const gallery = collection.data("lightGallery") as
            | { destroy(force: boolean): void }
            | undefined;
          gallery?.destroy(true);
          collection.lightGallery({
            selector: ".lightbox",
            thumbnail: 1,
            loadYoutubeThumbnail: false,
            loadVimeoThumbnail: false,
            showThumbByDefault: false,
            mode: "lg-fade",
            download: false,
            getCaptionFromTitleOrAlt: false,
          });
        });
      } else if (retries < maxRetries) {
        retries += 1;
        window.setTimeout(tryInit, 100);
      }
    };

    tryInit();

    return () => {
      retries = maxRetries;
    };
  }, []);

  return null;
}
