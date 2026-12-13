"use client";

import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import type {
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  RefCallback,
} from "react";

import type { NavGroup, NavItem, NavLink } from "@/components/industify/navigation";

import type { DropdownStateMode } from "./DesktopNavList";
import { NavAnchor } from "./NavAnchor";

interface ProductsNavItemProps {
  item: NavItem;
  isOpen: boolean;
  mode: DropdownStateMode;
  menuId: string;
  triggerRef: RefCallback<HTMLButtonElement>;
  panelRef: RefCallback<HTMLUListElement>;
  onItemMouseEnter: () => void;
  onItemMouseLeave: () => void;
  onItemBlur: (event: ReactFocusEvent<HTMLLIElement>) => void;
  onTriggerPointerDown: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onTriggerMouseEnter: () => void;
  onTriggerClick: () => void;
  onTriggerKeyDown: (event: ReactKeyboardEvent<HTMLButtonElement>) => void;
  onPanelClickCapture: (event: ReactMouseEvent<HTMLUListElement>) => void;
}

/** Desktop Businesses mega menu controlled by DesktopNavList's three-state model. */
export function ProductsNavItem({
  item,
  isOpen,
  mode,
  menuId,
  triggerRef,
  panelRef,
  onItemMouseEnter,
  onItemMouseLeave,
  onItemBlur,
  onTriggerPointerDown,
  onTriggerMouseEnter,
  onTriggerClick,
  onTriggerKeyDown,
  onPanelClickCapture,
}: ProductsNavItemProps) {
  const children = item.children ?? [];
  const groups = children.filter(
    (child): child is NavGroup => child.kind === "group",
  );
  const standaloneLinks = children.filter(
    (child): child is NavLink => child.kind !== "group",
  );

  return (
    <li
      className={`menu-item-has-children products-nav-item${isOpen ? " is-open" : ""}${mode === "pinned" ? " is-pinned" : ""}`}
      data-dropdown-state={mode}
      onMouseEnter={onItemMouseEnter}
      onMouseLeave={onItemMouseLeave}
      onBlur={onItemBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        className="pm-nav-trigger pm-products-trigger"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onPointerDown={onTriggerPointerDown}
        onMouseEnter={onTriggerMouseEnter}
        onClick={onTriggerClick}
        onKeyDown={onTriggerKeyDown}
      >
        {item.label}
      </button>

      <ul
        id={menuId}
        ref={panelRef}
        className={item.subMenuClassName ?? "sub-menu"}
        onClickCapture={onPanelClickCapture}
      >
        {standaloneLinks.map((link, index) => (
          <li key={`standalone-${link.label}-${link.href}-${index}`}>
            <NavAnchor item={link} />
          </li>
        ))}

        {groups.map((group, index) => (
          <li className="product-group" key={`group-${group.heading}-${index}`}>
            {group.textOnly || !group.href ? (
              <span className="menu-heading menu-heading--text">{group.heading}</span>
            ) : (
              <NavAnchor
                item={{ label: group.heading, href: group.href }}
                className="menu-heading"
              />
            )}
            {Array.isArray(group.subGroups) && group.subGroups.length > 0 ? (
              <ul className="sub-group-list">
                {group.subGroups.map((subGroup, subIndex) => (
                  <li key={`subgroup-${subGroup.heading}-${subIndex}`}>
                    {subGroup.textOnly || !subGroup.href ? (
                      <span className="sub-menu-heading sub-menu-heading--text">
                        {subGroup.heading}
                      </span>
                    ) : (
                      <NavAnchor
                        item={{ label: subGroup.heading, href: subGroup.href }}
                        className="sub-menu-heading"
                      />
                    )}
                    {subGroup.links.length > 0 && (
                      <ul>
                        {subGroup.links.map((link, linkIndex) => (
                          <li key={`subgrouplink-${link.label}-${linkIndex}`}>
                            {link.kind === "text" ? (
                              <span className="sub-group-text">{link.label}</span>
                            ) : link.external ? (
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pm-external-group-link"
                                aria-label={`${link.label} (opens in a new tab)`}
                              >
                                <span>{link.label}</span>
                                <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                              </a>
                            ) : (
                              <NavAnchor item={link} />
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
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
                    className="pm-external-site-btn"
                    aria-label={`Read More on ${group.heading} external website (opens in a new tab)`}
                  >
                    <span>Read More</span>
                    <ExternalLink size={13} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={group.readMore}
                    className="footer-link"
                  >
                    <span>Read More</span>
                    <ChevronRight size={13} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </li>
        ))}

        {item.footerLink && (
          <li className="products-nav-footer">
            <Link href={item.footerLink.href}>{item.footerLink.label}</Link>
          </li>
        )}
      </ul>
    </li>
  );
}
