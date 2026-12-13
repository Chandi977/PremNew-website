"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Building2,
  FileText,
  Home,
  LayoutGrid,
  Mail,
  Search,
  Settings,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import {
  industifyNav,
  type NavChild,
  type NavItem,
  type NavLink,
} from "@/components/industify/navigation";
import { NavAnchor } from "./NavAnchor";
import { SiteSearch } from "./SiteSearch";

function normalizePath(path: string | null) {
  if (!path) return "/";
  const pathname = path.split("#", 1)[0] || "/";
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function isLinkActive(link: NavLink, currentPath: string) {
  if (link.external) return false;
  const target = normalizePath(link.href);
  if (target === "/") return currentPath === "/";
  if (currentPath === target) return true;
  if (target === "/blogs" && currentPath.startsWith("/blogs/")) return true;
  if (target === "/products" && currentPath.startsWith("/products/")) {
    return true;
  }
  return false;
}

function hasActiveChild(children: NavChild[] | undefined, currentPath: string) {
  if (!children) return false;
  return children.some((child) => {
    if (child.kind === "group") {
      if (child.links.some((entry) => entry.kind !== "text" && !entry.external && normalizePath(entry.href) === currentPath)) {
        return true;
      }
      if (Array.isArray(child.subGroups) && child.subGroups.some((sg) => sg.links.some((entry) => entry.kind !== "text" && !entry.external && normalizePath(entry.href) === currentPath))) {
        return true;
      }
      return false;
    }
    return !child.external && normalizePath(child.href) === currentPath;
  });
}

function getInitialOpenKey(currentPath: string) {
  const match = industifyNav.find((item) =>
    hasActiveChild(item.children, currentPath),
  );
  return match ? `${match.label}-${match.href}` : null;
}

function getNavIcon(label: string) {
  switch (label.toLowerCase()) {
    case "about us":
      return Building2;
    case "businesses":
      return Box;
    case "capabilities":
      return Settings;
    case "industries":
      return LayoutGrid;
    case "media centre":
      return FileText;
    case "contact us":
      return Mail;
    case "get in touch":
      return Mail;
    default:
      return LayoutGrid;
  }
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pm-mobile-chevron${open ? " is-open" : ""}`}
    >
      <path
        d="M6 8 10 12 14 8"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileSubmenu({
  items,
  currentPath,
  footerLink,
  onNavigate,
}: {
  items: NavChild[];
  currentPath: string;
  footerLink?: NavLink;
  onNavigate: () => void;
}) {
  return (
    <ul className="pm-mobile-submenu">
      {items.map((item, index) => {
        if (item.kind === "group") {
          return (
            <li key={`mobile-group-${item.heading}-${index}`} className="pm-mobile-group">
              {item.textOnly || !item.href ? (
                <span className="pm-mobile-group-heading">{item.heading}</span>
              ) : (
                <NavAnchor
                  item={{ label: item.heading, href: item.href }}
                  className="pm-mobile-group-heading"
                  onClick={onNavigate}
                />
              )}
              {Array.isArray(item.subGroups) && item.subGroups.length > 0 ? (
                <ul className="pm-mobile-subgroups">
                  {item.subGroups.map((subGroup, subIndex) => (
                    <li key={`mobile-subgroup-${subGroup.heading}-${subIndex}`} className="pm-mobile-subgroup">
                      {subGroup.textOnly || !subGroup.href ? (
                        <span className="pm-mobile-subgroup-heading">{subGroup.heading}</span>
                      ) : (
                        <NavAnchor
                          item={{ label: subGroup.heading, href: subGroup.href }}
                          className="pm-mobile-subgroup-heading"
                          onClick={onNavigate}
                        />
                      )}
                      {subGroup.links.length > 0 && (
                        <ul className="pm-mobile-subgroup-links">
                          {subGroup.links.map((entry, linkIndex) => {
                            if (entry.kind === "text") {
                              return (
                                <li key={`mobile-subtext-${entry.label}-${linkIndex}`}>
                                  <span className="pm-mobile-sublink">{entry.label}</span>
                                </li>
                              );
                            }
                            const active =
                              !entry.external && normalizePath(entry.href) === currentPath;
                            return (
                              <li key={`mobile-sublink-${entry.label}-${entry.href}-${linkIndex}`}>
                                <NavAnchor
                                  item={entry}
                                  onClick={onNavigate}
                                  ariaCurrent={active ? "page" : undefined}
                                  className={`pm-mobile-sublink${active ? " is-active" : ""}`}
                                />
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="pm-mobile-group-links">
                  {item.links.map((entry, linkIndex) => {
                    if (entry.kind === "text") {
                      return (
                        <li key={`mobile-text-${entry.label}-${linkIndex}`}>
                          <span className="pm-mobile-sublink">{entry.label}</span>
                        </li>
                      );
                    }
                    const active =
                      !entry.external && normalizePath(entry.href) === currentPath;
                    return (
                      <li key={`mobile-link-${entry.label}-${entry.href}-${linkIndex}`}>
                        <NavAnchor
                          item={entry}
                          onClick={onNavigate}
                          ariaCurrent={active ? "page" : undefined}
                          className={`pm-mobile-sublink${active ? " is-active" : ""}`}
                        />
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        }

        const active = !item.external && normalizePath(item.href) === currentPath;
        return (
          <li key={`mobile-link-${item.label}-${item.href}-${index}`}>
            <NavAnchor
              item={item}
              onClick={onNavigate}
              ariaCurrent={active ? "page" : undefined}
              className={`pm-mobile-sublink${active ? " is-active" : ""}`}
            />
          </li>
        );
      })}

      {footerLink && (
        <li className="pm-mobile-submenu-footer">
          <NavAnchor
            item={footerLink}
            onClick={onNavigate}
            className="pm-mobile-sublink pm-mobile-portfolio-link"
          />
        </li>
      )}
    </ul>
  );
}

export function MobileLogoBarPlaceholder({ logoAlt }: { logoAlt: string }) {
  return (
    <div className="logo_hamb">
      <div className="in">
        <div className="menu_logo">
          <Link href="/">
            <Image src="/logo.png" alt={logoAlt} width={200} height={147} />
          </Link>
        </div>
        <div className="pm-mobile-actions">
          <div className="pm-mobile-search-btn" aria-hidden="true">
            <Search size={18} strokeWidth={2} />
          </div>
          <button
            type="button"
            className="pm-mobile-toggle"
            aria-label="Open navigation menu"
            aria-expanded={false}
          >
            <span className="pm-mobile-toggle-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function MobileHeaderMenu({ logoAlt }: { logoAlt: string }) {
  const pathname = normalizePath(usePathname());
  const drawerId = useId();
  const [searchOpen, setSearchOpen] = useState(false);
  const [navState, setNavState] = useState<{
    path: string;
    open: boolean;
    openKey: string | null;
  }>(() => ({
    path: pathname,
    open: false,
    openKey: getInitialOpenKey(pathname),
  }));

  const menuOpen = navState.path === pathname && navState.open;
  const openKey =
    navState.path === pathname ? navState.openKey : getInitialOpenKey(pathname);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNavState((prev) => ({ ...prev, path: pathname, open: false }));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, pathname]);

  const closeMenu = () => {
    setNavState({
      path: pathname,
      open: false,
      openKey: getInitialOpenKey(pathname),
    });
  };

  const toggleMenu = () => {
    setSearchOpen(false);
    setNavState((prev) => {
      const currentOpen = prev.path === pathname && prev.open;
      const currentOpenKey =
        prev.path === pathname ? prev.openKey : getInitialOpenKey(pathname);
      return {
        path: pathname,
        open: !currentOpen,
        openKey: !currentOpen
          ? (currentOpenKey ?? getInitialOpenKey(pathname))
          : currentOpenKey,
      };
    });
  };

  const toggleGroup = (item: NavItem) => {
    const key = `${item.label}-${item.href}`;
    setNavState((prev) => {
      const currentOpen = prev.path === pathname && prev.open;
      const currentOpenKey =
        prev.path === pathname ? prev.openKey : getInitialOpenKey(pathname);
      return {
        path: pathname,
        open: currentOpen,
        openKey: currentOpenKey === key ? null : key,
      };
    });
  };

  return (
    <>
      <div className="logo_hamb">
        <div className="in">
          <div className="menu_logo">
            <Link href="/" onClick={closeMenu}>
              <Image src="/logo.png" alt={logoAlt} width={200} height={147} />
            </Link>
          </div>
          <div className="pm-mobile-actions">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`pm-mobile-search-btn${searchOpen ? " is-active" : ""}`}
              aria-label={searchOpen ? "Close site search" : "Open site search"}
              aria-expanded={searchOpen}
            >
              {searchOpen ? (
                <X size={18} strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Search size={18} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMenu}
              className={`pm-mobile-toggle${menuOpen ? " is-active" : ""}`}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls={drawerId}
            >
              <span className="pm-mobile-toggle-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="pm-mobile-search-dropdown">
            <SiteSearch variant="mobile" />
          </div>
        )}
      </div>

      <nav
        id={drawerId}
        className={`pm-mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <ul className="pm-mobile-nav">
          {industifyNav.map((item) => {
            const key = `${item.label}-${item.href}`;
            const hasChildren = Boolean(item.children?.length);
            const isExpanded = openKey === key;
            const childActive = hasActiveChild(item.children, pathname);
            const directActive = hasChildren
              ? item.label !== "More" &&
                normalizePath(item.href) === pathname
              : isLinkActive(item, pathname);
            const isActive = directActive || childActive;
            const Icon = getNavIcon(item.label);

            return (
              <li
                key={key}
                className={`pm-mobile-item${isActive ? " is-active" : ""}${
                  isExpanded ? " is-expanded" : ""
                }`}
              >
                {hasChildren ? (
                  <>
                    <div className="pm-mobile-row">
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={directActive ? "page" : undefined}
                        className="pm-mobile-link"
                      >
                        <Icon className="pm-mobile-item-icon" size={18} strokeWidth={1.85} aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleGroup(item)}
                        className="pm-mobile-expand"
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label} menu`}
                      >
                        <ChevronIcon open={isExpanded} />
                      </button>
                    </div>
                    {isExpanded && item.children && (
                      <MobileSubmenu
                        items={item.children}
                        currentPath={pathname}
                        footerLink={item.footerLink}
                        onNavigate={closeMenu}
                      />
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={directActive ? "page" : undefined}
                    className="pm-mobile-link pm-mobile-link--single"
                  >
                    <Icon className="pm-mobile-item-icon" size={18} strokeWidth={1.85} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="pm-mobile-drawer-footer">
          <div className="pm-mobile-drawer-footer-inner">
            <p className="pm-mobile-drawer-cta-title">
              Let&apos;s Build
              <br />
              Together
            </p>
            <span className="pm-mobile-drawer-divider" aria-hidden="true" />
            <Link
              href="/request-a-quote"
              onClick={closeMenu}
              className="pm-mobile-drawer-cta-btn"
            >
              <span>Request a Quote</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
