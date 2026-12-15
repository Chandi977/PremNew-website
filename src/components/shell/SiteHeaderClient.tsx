"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  premIndustriesNav,
  type NavChild,
  type NavGroup,
  type NavLink,
} from "@/lib/navigation";
import { siteSearchItems } from "@/components/shell/search";

import "./site-header.css";

type MegaKey = "about" | "business" | "cap" | "media";

interface MegaFeature {
  image: string;
  alt: string;
  label: string;
  href: string;
}

const MEGA_META: Record<
  MegaKey,
  { title: string; description: string; feature: MegaFeature }
> = {
  about: {
    title: "About Prem Industries",
    description:
      "Founded in 1977, building diversified manufacturing excellence across India.",
    feature: {
      image: "/about/vision.webp",
      alt: "Prem Industries leadership and vision",
      label: "Explore Our Journey",
      href: "/about/our-journey",
    },
  },
  business: {
    title: "Our Businesses",
    description:
      "From corrugated, flexible and rigid packaging to custom injection moulding, precision sheet metal fabrication, steel trading and group enterprises.",
    feature: {
      image:
        "/home/hero-packaging.webp",
      alt: "Automated corrugated packaging production line",
      label: "Explore All Businesses",
      href: "/products",
    },
  },
  cap: {
    title: "Manufacturing Capabilities",
    description:
      "Four specialised units, in-house R&D, tooling and disciplined quality systems.",
    feature: {
      image:
        "/quality/dispatch-approval.webp",
      alt: "Prem Industries manufacturing and warehousing infrastructure",
      label: "Explore Infrastructure",
      href: "/infrastructure",
    },
  },
  media: {
    title: "Media Centre",
    description:
      "News, exhibitions, manufacturing updates and industry insights.",
    feature: {
      image:
        "/quality/hero-inspection.webp",
      alt: "Prem Industries quality testing and research laboratory",
      label: "Latest News & Updates",
      href: "/blogs",
    },
  },
};

function isNavGroup(child: NavChild): child is NavGroup {
  return "kind" in child && child.kind === "group";
}

function normalizeQuery(value: string) {
  return value
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function ChevronIcon() {
  return (
    <svg
      className="pm-nav-chev"
      viewBox="0 0 12 8"
      width="10"
      height="7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="m1 1 5 5 5-5" />
    </svg>
  );
}

function PhoneIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 3h4l2 5-2.5 2a13 13 0 0 0 5.5 5.5L16 13l5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m16 16 4.4 4.4" />
    </svg>
  );
}

function NavAnchor({
  link,
  onNavigate,
}: {
  link: NavLink;
  onNavigate?: () => void;
}) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} onClick={onNavigate}>
      {link.label}
    </Link>
  );
}

export function SiteHeaderClient() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMega, setActiveMega] = useState<MegaKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveMega(null);
    setSearchOpen(false);
    setDrawerOpen(false);
  }

  const aboutItem = premIndustriesNav.find((item) => item.label === "About Us");
  const businessItem = premIndustriesNav.find(
    (item) => item.label === "BUSINESSES",
  );
  const capItem = premIndustriesNav.find(
    (item) => item.label === "Capabilities",
  );
  const mediaItem = premIndustriesNav.find(
    (item) => item.label === "Media Centre",
  );

  // Escape key closes open panels
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMega(null);
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const searchResults = useMemo(() => {
    const normalized = normalizeQuery(query);
    if (!normalized) return siteSearchItems.slice(0, 8);
    return siteSearchItems
      .filter((item) =>
        normalizeQuery(
          `${item.label} ${item.category} ${item.keywords}`,
        ).includes(normalized),
      )
      .slice(0, 10);
  }, [query]);

  const clearHoverTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const closeAll = () => {
    clearHoverTimer();
    setActiveMega(null);
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  const openMegaOnHover = (key: MegaKey) => {
    clearHoverTimer();
    if (searchOpen) return;
    setActiveMega(key);
  };

  const scheduleCloseMega = () => {
    clearHoverTimer();
    hoverCloseTimerRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 150);
  };

  const toggleMega = (key: MegaKey) => {
    clearHoverTimer();
    setSearchOpen(false);
    setActiveMega((prev) => (prev === key ? null : key));
  };

  const toggleSearch = () => {
    setActiveMega(null);
    setSearchOpen((prev) => !prev);
  };

  const overlayOpen = activeMega !== null || searchOpen;

  const aboutLinks =
    aboutItem?.children?.filter((c): c is NavLink => !isNavGroup(c)) ?? [];
  const capLinks =
    capItem?.children?.filter((c): c is NavLink => !isNavGroup(c)) ?? [];
  const mediaLinks =
    mediaItem?.children?.filter((c): c is NavLink => !isNavGroup(c)) ?? [];
  const businessGroups =
    businessItem?.children?.filter((c): c is NavGroup => isNavGroup(c)) ?? [];
  const overseasOfficeGroup = businessGroups
    .flatMap((group) => group.subGroups ?? [])
    .find((group) => group.heading === "Overseas Office");

  return (
    <>
      <header className="pm-nav-header industify_fn_header">
        <div className="pm-nav-utility">
          <div className="pm-nav-shell">
            <div className="pm-nav-utility-left">
              <a
                href="tel:+918447247227"
                aria-label="Call Prem Industries at +91-84472 47227"
              >
                <PhoneIcon size={15} />
                <span>+91-84472 47227</span>
              </a>
              <span className="pm-nav-utility-sep" aria-hidden="true">
                |
              </span>
              <a
                href="https://www.premindustries.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.premindustries.in
              </a>
            </div>
            <div
              className="pm-nav-utility-social"
              aria-label="Prem Industries social media"
            >
              <a
                href="https://www.linkedin.com/company/prem-industries-india"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prem Industries on LinkedIn"
              >
                <Linkedin size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/premindustriesindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prem Industries on Facebook"
              >
                <Facebook size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/prem_industries_india"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prem Industries on Instagram"
              >
                <Instagram size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div
          className="pm-nav-mainbar"
          onMouseLeave={scheduleCloseMega}
          onMouseEnter={clearHoverTimer}
        >
          <div className="pm-nav-shell pm-nav-row">
            <Link
              className="pm-nav-brand"
              href="/"
              aria-label="Prem Industries home"
              onClick={closeAll}
            >
              <Image
                src="/logo.png"
                alt="Prem Industries India Limited"
                width={88}
                height={75}
                priority
              />
            </Link>

            <nav className="pm-desktop-nav" aria-label="Main navigation">
              <Link
                className={`pm-nav-link${pathname === "/" ? " is-active" : ""}`}
                href="/"
                onMouseEnter={() => setActiveMega(null)}
                onClick={closeAll}
              >
                Home
              </Link>
              <button
                type="button"
                className="pm-nav-trigger"
                aria-controls="pm-mega-menu"
                aria-expanded={activeMega === "about"}
                onMouseEnter={() => openMegaOnHover("about")}
                onClick={() => toggleMega("about")}
              >
                About Us
                <ChevronIcon />
              </button>
              <button
                type="button"
                className="pm-nav-trigger"
                aria-controls="pm-mega-menu"
                aria-expanded={activeMega === "business"}
                onMouseEnter={() => openMegaOnHover("business")}
                onClick={() => toggleMega("business")}
              >
                Businesses
                <ChevronIcon />
              </button>
              <button
                type="button"
                className="pm-nav-trigger"
                aria-controls="pm-mega-menu"
                aria-expanded={activeMega === "cap"}
                onMouseEnter={() => openMegaOnHover("cap")}
                onClick={() => toggleMega("cap")}
              >
                Capabilities
                <ChevronIcon />
              </button>
              <Link
                className={`pm-nav-link${
                  pathname === "/sustainability" ? " is-active" : ""
                }`}
                href="/sustainability"
                onMouseEnter={() => setActiveMega(null)}
                onClick={closeAll}
              >
                Sustainability
              </Link>
              <button
                type="button"
                className="pm-nav-trigger"
                aria-controls="pm-mega-menu"
                aria-expanded={activeMega === "media"}
                onMouseEnter={() => openMegaOnHover("media")}
                onClick={() => toggleMega("media")}
              >
                Media Centre
                <ChevronIcon />
              </button>
            </nav>

            <div className="pm-nav-actions">
              <button
                type="button"
                className="pm-search-trigger"
                aria-label="Search site"
                aria-expanded={searchOpen}
                aria-controls="pm-search-panel"
                onClick={toggleSearch}
              >
                <SearchIcon />
                <span>Search</span>
              </button>
              <Link
                className="pm-nav-contact"
                href="/contact"
                onClick={closeAll}
              >
                Contact Us <span aria-hidden="true">→</span>
              </Link>
              <button
                type="button"
                className="pm-menu-toggle"
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={drawerOpen}
                onClick={() => {
                  setActiveMega(null);
                  setSearchOpen(false);
                  setDrawerOpen(true);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mega Menu */}
          <div
            id="pm-mega-menu"
            className={`pm-mega${activeMega ? " is-open" : ""}`}
            data-kind={activeMega ?? undefined}
            aria-label="Navigation submenu"
            aria-hidden={!activeMega}
          >
            {activeMega ? (
              <div className="pm-nav-shell pm-mega-inner">
                <div className="pm-mega-intro">
                  <h2>{MEGA_META[activeMega].title}</h2>
                  <p>{MEGA_META[activeMega].description}</p>
                  {activeMega === "business" ? (
                    <Link
                      className="pm-mega-intro-link"
                      href="/products"
                      onClick={closeAll}
                    >
                      Explore All Businesses <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </div>

                {activeMega === "about" ? (
                  <>
                    <div className="pm-mega-group">
                      <h3>Company</h3>
                      {aboutLinks.slice(0, 3).map((link) => (
                        <NavAnchor
                          key={link.label}
                          link={link}
                          onNavigate={closeAll}
                        />
                      ))}
                    </div>
                    <div className="pm-mega-group">
                      <h3>People &amp; Partners</h3>
                      {aboutLinks.slice(3).map((link) => (
                        <NavAnchor
                          key={link.label}
                          link={link}
                          onNavigate={closeAll}
                        />
                      ))}
                      <Link href="/career" onClick={closeAll}>
                        Careers
                      </Link>
                    </div>
                  </>
                ) : null}

                {activeMega === "business"
                  ? businessGroups.map((grp) => (
                      <div className="pm-mega-group" key={grp.heading}>
                        <h3>{grp.heading}</h3>
                        {grp.links
                          .filter((l): l is NavLink => "href" in l)
                          .map((link) => (
                            <NavAnchor
                              key={link.label}
                              link={link}
                              onNavigate={closeAll}
                            />
                          ))}
                        {grp.readMore ? (
                          grp.readMore.startsWith("http") ? (
                            <a
                              className="pm-mega-readmore"
                              href={grp.readMore}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={closeAll}
                            >
                              Visit Prem Packaging ↗
                            </a>
                          ) : (
                            <Link
                              className="pm-mega-readmore"
                              href={grp.readMore}
                              onClick={closeAll}
                            >
                              {grp.heading === "Injection Moulding"
                                ? "Visit Injection Moulding →"
                                : "Visit Sheet Metal →"}
                            </Link>
                          )
                        ) : null}
                        {grp.subGroups ? (
                          <div className="pm-mega-subgroups">
                            {grp.subGroups
                              .filter(
                                (sub) => sub.heading !== overseasOfficeGroup?.heading,
                              )
                              .map((sub) => (
                                <div className="pm-mega-subgroup" key={sub.heading}>
                                  <h4
                                    className={`pm-mega-subheading${sub.textOnly || !sub.href ? " pm-mega-subheading--text" : ""}`}
                                  >
                                    {sub.textOnly || !sub.href ? (
                                      sub.heading
                                    ) : (
                                      <Link href={sub.href} onClick={closeAll}>
                                        {sub.heading}
                                      </Link>
                                    )}
                                  </h4>
                                  {sub.links.length > 0 ? (
                                    <ul className="pm-mega-sublist">
                                      {sub.links.map((subLink) => (
                                        <li key={subLink.label}>
                                          {"href" in subLink ? (
                                            <NavAnchor
                                              link={subLink}
                                              onNavigate={closeAll}
                                            />
                                          ) : (
                                            <span className="pm-mega-subtext">
                                              {subLink.label}
                                            </span>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  ) : null}
                                </div>
                              ))}
                          </div>
                        ) : null}
                      </div>
                    ))
                  : null}

                {activeMega === "cap" ? (
                  <>
                    <div className="pm-mega-group">
                      <h3>Core Capabilities</h3>
                      {capLinks
                        .slice(0, Math.ceil(capLinks.length / 2))
                        .map((link) => (
                          <NavAnchor
                            key={link.label}
                            link={link}
                            onNavigate={closeAll}
                          />
                        ))}
                    </div>
                    <div className="pm-mega-group">
                      <h3>Engineering &amp; Operations</h3>
                      {capLinks
                        .slice(Math.ceil(capLinks.length / 2))
                        .map((link) => (
                          <NavAnchor
                            key={link.label}
                            link={link}
                            onNavigate={closeAll}
                          />
                        ))}
                    </div>
                  </>
                ) : null}

                {activeMega === "media" ? (
                  <div className="pm-mega-group">
                    <h3>Explore Media</h3>
                    {mediaLinks.map((link) => (
                      <NavAnchor
                        key={link.label}
                        link={link}
                        onNavigate={closeAll}
                      />
                    ))}
                  </div>
                ) : null}

                <div className="pm-mega-feature-column">
                  <Link
                    className="pm-mega-feature"
                    href={MEGA_META[activeMega].feature.href}
                    onClick={closeAll}
                  >
                    <div className="pm-mega-feature-media">
                      <Image
                        src={MEGA_META[activeMega].feature.image}
                        alt={MEGA_META[activeMega].feature.alt}
                        fill
                        sizes="280px"
                      />
                    </div>
                    <span>
                      {MEGA_META[activeMega].feature.label}{" "}
                      <span aria-hidden="true">→</span>
                    </span>
                  </Link>

                  {activeMega === "business" && overseasOfficeGroup ? (
                    <div className="pm-mega-overseas-office">
                      <h4 className="pm-mega-subheading pm-mega-subheading--text">
                        {overseasOfficeGroup.heading}
                      </h4>
                      {overseasOfficeGroup.links.length > 0 ? (
                        <ul className="pm-mega-sublist">
                          {overseasOfficeGroup.links.map((entry) => (
                            <li key={entry.label}>
                              {"href" in entry ? (
                                <NavAnchor link={entry} onNavigate={closeAll} />
                              ) : (
                                <span className="pm-mega-subtext">
                                  {entry.label}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {/* Search Panel */}
          <section
            id="pm-search-panel"
            className={`pm-search-panel${searchOpen ? " is-open" : ""}`}
            aria-label="Site search"
            aria-hidden={!searchOpen}
          >
            <div className="pm-nav-shell pm-search-inner">
              <label htmlFor="pm-nav-search-input">
                What are you looking for?
              </label>
              <div className="pm-search-field">
                <SearchIcon />
                <input
                  ref={searchInputRef}
                  id="pm-nav-search-input"
                  type="search"
                  placeholder="Search pages and capabilities..."
                  autoComplete="off"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query ? (
                  <button
                    type="button"
                    className="pm-search-clear"
                    onClick={() => setQuery("")}
                  >
                    Clear
                  </button>
                ) : null}
              </div>
              <p className="pm-search-hint" aria-live="polite">
                {query
                  ? `${searchResults.length} matching result${
                      searchResults.length === 1 ? "" : "s"
                    }`
                  : "Explore popular pages"}
              </p>
              <div className="pm-search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((item) =>
                    item.external ? (
                      <a
                        key={`${item.href}-${item.label}`}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeAll}
                      >
                        <span>{item.label}</span>
                        <span className="pm-search-cat">{item.category}</span>
                      </a>
                    ) : (
                      <Link
                        key={`${item.href}-${item.label}`}
                        href={item.href}
                        onClick={closeAll}
                      >
                        <span>{item.label}</span>
                        <span className="pm-search-cat">{item.category}</span>
                      </Link>
                    ),
                  )
                ) : (
                  <p>No matching pages found.</p>
                )}
              </div>
            </div>
          </section>
        </div>
      </header>

      <div
        className={`pm-nav-shade${overlayOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={closeAll}
      />

      {drawerOpen ? (
        <>
          <div
            className="pm-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="pm-mobile-drawer is-open"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="pm-drawer-head">
              <Link
                href="/"
                aria-label="Prem Industries home"
                onClick={closeAll}
              >
                <Image
                  src="/logo.png"
                  alt="Prem Industries India Limited"
                  width={72}
                  height={62}
                />
              </Link>
              <button
                type="button"
                className="pm-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
              >
                ×
              </button>
            </div>

            <nav className="pm-drawer-nav" aria-label="Mobile menu">
              <Link
                className="pm-drawer-direct"
                href="/"
                onClick={closeAll}
              >
                Home
              </Link>
              <details>
                <summary>
                  About Us <ChevronIcon />
                </summary>
                <div className="pm-drawer-links">
                  {aboutLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeAll}
                    />
                  ))}
                  <Link href="/career" onClick={closeAll}>
                    Careers
                  </Link>
                </div>
              </details>

              <details>
                <summary>
                  Businesses <ChevronIcon />
                </summary>
                <div className="pm-drawer-links">
                  {businessGroups.map((grp) => (
                    <div key={grp.heading}>
                      <h3>{grp.heading}</h3>
                      {grp.links
                        .filter((l): l is NavLink => "href" in l)
                        .map((link) => (
                          <NavAnchor
                            key={link.label}
                            link={link}
                            onNavigate={closeAll}
                          />
                        ))}
                      {grp.readMore ? (
                        grp.readMore.startsWith("http") ? (
                          <a
                            className="pm-mega-readmore"
                            href={grp.readMore}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeAll}
                          >
                            Visit Prem Packaging ↗
                          </a>
                        ) : (
                          <Link
                            className="pm-mega-readmore"
                            href={grp.readMore}
                            onClick={closeAll}
                          >
                            {grp.heading === "Injection Moulding"
                              ? "Visit Injection Moulding →"
                              : "Visit Sheet Metal →"}
                          </Link>
                        )
                      ) : null}
                      {grp.subGroups?.map((sub) => (
                        <div className="pm-drawer-subgroup" key={sub.heading}>
                          <h4
                            className={`pm-drawer-subheading${sub.textOnly || !sub.href ? " pm-drawer-subheading--text" : ""}`}
                          >
                            {sub.textOnly || !sub.href ? (
                              sub.heading
                            ) : (
                              <Link href={sub.href} onClick={closeAll}>
                                {sub.heading}
                              </Link>
                            )}
                          </h4>
                          {sub.links.length > 0 ? (
                            <div className="pm-drawer-sublist">
                              {sub.links.map((subLink) =>
                                "href" in subLink ? (
                                  <NavAnchor
                                    key={subLink.label}
                                    link={subLink}
                                    onNavigate={closeAll}
                                  />
                                ) : (
                                  <span
                                    key={subLink.label}
                                    className="pm-drawer-subtext"
                                  >
                                    {subLink.label}
                                  </span>
                                ),
                              )}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </details>

              <details>
                <summary>
                  Capabilities <ChevronIcon />
                </summary>
                <div className="pm-drawer-links">
                  {capLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeAll}
                    />
                  ))}
                </div>
              </details>

              <Link
                className="pm-drawer-direct"
                href="/sustainability"
                onClick={closeAll}
              >
                Sustainability
              </Link>

              <details>
                <summary>
                  Media Centre <ChevronIcon />
                </summary>
                <div className="pm-drawer-links">
                  {mediaLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeAll}
                    />
                  ))}
                </div>
              </details>
            </nav>

            <div className="pm-drawer-bottom">
              <a href="tel:+918447247227">
                <PhoneIcon size={16} />
                <span>+91-84472 47227</span>
              </a>
              <a
                href="https://www.premindustries.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.premindustries.in
              </a>
              <Link
                className="pm-nav-contact"
                href="/contact"
                onClick={closeAll}
              >
                Contact Us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}
