"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import type { NavGroup, NavItem, NavLink } from "@/lib/navigation";

import { NavAnchor } from "./NavAnchor";

/** Desktop Products dropdown: hover for mouse, explicit toggle for keyboard. */
export function ProductsNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const focusFirstOnOpen = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !focusFirstOnOpen.current) return;
    focusFirstOnOpen.current = false;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [open]);

  const children = item.children ?? [];
  const groups = children.filter(
    (child): child is NavGroup => child.kind === "group",
  );
  const standaloneLinks = children.filter(
    (child): child is NavLink => child.kind !== "group",
  );

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) {
        panelRef.current?.querySelector<HTMLElement>("a")?.focus();
      } else {
        focusFirstOnOpen.current = true;
        setOpen(true);
      }
      return;
    }
  };

  return (
    <li
      className={`menu-item-has-children products-nav-item${open ? " is-open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="pm-products-trigger"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        {item.label}
      </button>

      <ul
        id={menuId}
        ref={panelRef}
        className={item.subMenuClassName ?? "sub-menu"}
      >
        {standaloneLinks.map((link, index) => (
          <li key={`standalone-${link.label}-${link.href}-${index}`}>
            <NavAnchor item={link} />
          </li>
        ))}

        {groups.map((group, index) => (
          <li className="product-group" key={`group-${group.heading}-${index}`}>
            {group.textOnly ? (
              <span className="menu-heading menu-heading--text">{group.heading}</span>
            ) : (
              <NavAnchor
                item={{ label: group.heading, href: group.href }}
                className="menu-heading"
              />
            )}
            {Array.isArray(group.subGroups) && group.subGroups.length > 0 ? (
              <>
                <ul className="sub-group-list">
                  {group.subGroups.map((subGroup, subIndex) => (
                    <li key={`subgroup-${subGroup.heading}-${subIndex}`}>
                      {subGroup.textOnly ? (
                        <span className="sub-menu-heading sub-menu-heading--text">
                          {subGroup.heading}
                        </span>
                      ) : (
                        <NavAnchor
                          item={{ label: subGroup.heading, href: subGroup.href }}
                          className="sub-menu-heading"
                        />
                      )}
                      <ul>
                        {subGroup.links.map((link, linkIndex) => (
                          <li key={`subgrouplink-${link.label}-${linkIndex}`}>
                            {link.kind === "text" ? (
                              <span className="sub-group-text">{link.label}</span>
                            ) : (
                              <NavAnchor item={link} />
                            )}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul>
                {group.links.map((link, linkIndex) => (
                  <li key={`grouplink-${link.label}-${linkIndex}`}>
                    {link.kind === "text" ? (
                      <span className="sub-group-text">{link.label}</span>
                    ) : (
                      <NavAnchor item={link} />
                    )}
                  </li>
                ))}
              </ul>
            )}
            {group.readMore && (
              <div className="product-group-readmore">
                {group.readMore.startsWith("http") ? (
                  <a
                    href={group.readMore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                    aria-label={`Explore ${group.heading} on external site (opens in a new tab)`}
                  >
                    Read More
                    <ChevronRight size={12} className="footer-link-chevron" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={group.readMore}
                    className="footer-link"
                    aria-label={`Explore ${group.heading}`}
                  >
                    Read More
                    <ChevronRight size={12} className="footer-link-chevron" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </li>
        ))}

        {item.footerLink && (
          <li className="products-nav-footer">
            <NavAnchor item={item.footerLink} />
          </li>
        )}
      </ul>
    </li>
  );
}
