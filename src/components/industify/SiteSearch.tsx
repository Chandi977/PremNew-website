"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react";

import { siteSearchItems } from "@/components/industify/search";

type SiteSearchProps = {
  variant: "desktop" | "mobile";
};

const normalize = (value: string) =>
  value
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function SiteSearch({ variant }: SiteSearchProps) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => {
    const normalizedQuery = normalize(query);

    if (!normalizedQuery) return siteSearchItems.slice(0, 6);

    return siteSearchItems
      .map((item) => {
        const label = normalize(item.label);
        const haystack = normalize(`${item.label} ${item.category} ${item.keywords}`);
        const score = label === normalizedQuery
          ? 0
          : label.startsWith(normalizedQuery)
            ? 1
            : label.includes(normalizedQuery)
              ? 2
              : haystack.includes(normalizedQuery)
                ? 3
                : 4;
        return { item, score };
      })
      .filter(({ score }) => score < 4)
      .sort((a, b) => a.score - b.score || a.item.label.localeCompare(b.item.label))
      .slice(0, 6)
      .map(({ item }) => item);
  }, [query]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const closeSearch = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  const navigateToResult = (index = activeIndex) => {
    const result = results[index >= 0 ? index : 0];
    if (!result) return;
    closeSearch();
    setQuery("");

    if (result.external) {
      window.open(result.href, "_blank", "noopener,noreferrer");
      return;
    }

    router.push(result.href);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigateToResult();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => (current <= 0 ? results.length - 1 : current - 1));
    } else if (event.key === "Enter" && open && results.length > 0) {
      event.preventDefault();
      navigateToResult();
    } else if (event.key === "Escape") {
      closeSearch();
    }
  };

  const showPanel = open && (query.trim().length > 0 || results.length > 0);

  return (
    <div
      ref={rootRef}
      className={`pm-site-search pm-site-search--${variant}`}
    >
      <form role="search" onSubmit={handleSubmit} className="pm-site-search-form">
        <label htmlFor={inputId} className="pm-visually-hidden">
          Search the Prem Industries website
        </label>
        <button type="submit" className="pm-site-search-submit" aria-label="Search website">
          <Search size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="pm-site-search-input"
          placeholder="Search site"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        />
        {query && (
          <button
            type="button"
            className="pm-site-search-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActiveIndex(-1);
            }}
          >
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </form>

      <p className="pm-visually-hidden" role="status" aria-live="polite">
        {query.trim() ? `${results.length} search results` : "Suggested pages"}
      </p>

      {showPanel && (
        <div className="pm-site-search-panel">
          <p className="pm-site-search-heading">
            {query.trim() ? "Search results" : "Suggested pages"}
          </p>
          {results.length > 0 ? (
            <div id={listId} role="listbox" aria-label="Website search results">
              {results.map((result, index) => {
                const sharedProps = {
                  id: `${listId}-${index}`,
                  role: "option" as const,
                  "aria-selected": activeIndex === index,
                  className: `pm-site-search-result${activeIndex === index ? " is-active" : ""}`,
                  onMouseEnter: () => setActiveIndex(index),
                  onFocus: () => setActiveIndex(index),
                  onClick: () => {
                    closeSearch();
                    setQuery("");
                  },
                };

                return result.external ? (
                  <a
                    key={result.href}
                    {...sharedProps}
                    href={result.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{result.label}</span>
                    <small>{result.category} (opens in a new tab)</small>
                  </a>
                ) : (
                  <Link key={result.href} {...sharedProps} href={result.href}>
                    <span>{result.label}</span>
                    <small>{result.category}</small>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="pm-site-search-empty">
              No matching page. Try a product or service name.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
