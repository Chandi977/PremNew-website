"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { industifyNav, type NavChild } from "@/components/industify/navigation";

import { NavAnchor } from "./NavAnchor";
import { ProductsNavItem } from "./ProductsNavItem";

export type DropdownStateMode = "closed" | "hover" | "pinned";

type ActiveDropdown = {
  key: string;
  mode: "hover" | "pinned";
  pathname: string;
} | null;

const HOVER_OPEN_DELAY_MS = 110;
const HOVER_SWITCH_DELAY_MS = 70;
const HOVER_CLOSE_DELAY_MS = 140;

function NavChildren({
  items,
  onLinkClick,
}: {
  items: NavChild[];
  onLinkClick: () => void;
}) {
  return (
    <>
      {items.map((item, index) => {
        if (item.kind === "group") {
          return (
            <li key={`group-${item.heading}-${index}`} className="product-group">
              <p className="menu-heading">{item.heading}</p>
              <ul>
                {item.links.map((entry, linkIndex) => {
                  if (entry.kind === "text") {
                    return (
                      <li key={`text-${entry.label}-${linkIndex}`}>
                        {entry.label}
                      </li>
                    );
                  }
                  return (
                    <li
                      key={`link-${entry.label}-${entry.href}-${linkIndex}`}
                      onClick={onLinkClick}
                    >
                      <NavAnchor item={entry} />
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        }

        return (
          <li
            key={`link-${item.label}-${item.href}-${index}`}
            onClick={onLinkClick}
          >
            <NavAnchor item={item} />
          </li>
        );
      })}
    </>
  );
}

export function DesktopNavList({ className }: { className: string }) {
  const pathname = usePathname();
  const baseId = useId();

  const [rawActive, setActive] = useState<ActiveDropdown>(null);
  const active = rawActive && rawActive.pathname === pathname ? rawActive : null;

  const navRef = useRef<HTMLUListElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLUListElement | null>>({});
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressedKeyRef = useRef<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");
  const focusFirstKeyRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAll = useCallback(() => {
    clearTimers();
    setActive(null);
  }, [clearTimers]);

  // Cleanup timers on unmount
  useEffect(() => () => clearTimers(), [clearTimers]);

  // Global Escape & outside click handling for any open menu
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const keyToFocus = active.key;
        clearTimers();
        suppressedKeyRef.current = keyToFocus;
        setActive(null);
        triggerRefs.current[keyToFocus]?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      const activePanel = panelRefs.current[active.key];
      const activeTrigger = triggerRefs.current[active.key];
      if (
        !activePanel?.contains(target) &&
        !activeTrigger?.contains(target)
      ) {
        clearTimers();
        suppressedKeyRef.current = null;
        setActive(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [active, clearTimers]);

  // Move keyboard focus into panel when opened via ArrowDown
  useLayoutEffect(() => {
    if (!active || focusFirstKeyRef.current !== active.key) return;
    focusFirstKeyRef.current = null;
    panelRefs.current[active.key]?.querySelector<HTMLElement>("a")?.focus();
  }, [active]);

  const handleTriggerPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    lastPointerTypeRef.current = event.pointerType || "mouse";
  };

  const handleTriggerMouseEnter = (key: string) => {
    if (lastPointerTypeRef.current === "touch") return;
    if (suppressedKeyRef.current === key) return;

    // A click-pinned dropdown stays open until explicitly closed, switched by click, or dismissed.
    if (active?.mode === "pinned") return;

    clearTimers();
    if (active?.key === key && active.mode === "hover") return;

    const delay = active?.mode === "hover" ? HOVER_SWITCH_DELAY_MS : HOVER_OPEN_DELAY_MS;
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null;
      setActive({ key, mode: "hover", pathname });
    }, delay);
  };

  const handleItemMouseEnter = (key: string) => {
    // Only keep an already hover-open menu alive during trigger -> panel cursor transfer.
    // Never initiate opening from the <li> container.
    if (active?.key === key && active.mode === "hover" && closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleItemMouseLeave = (key: string) => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (suppressedKeyRef.current === key) {
      suppressedKeyRef.current = null;
    }
    if (active?.key === key && active.mode === "hover") {
      if (closeTimerRef.current !== null) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        closeTimerRef.current = null;
        setActive((current) =>
          current?.key === key && current.mode === "hover" ? null : current,
        );
      }, HOVER_CLOSE_DELAY_MS);
    }
  };

  const handleTriggerClick = (key: string) => {
    clearTimers();
    if (active?.key === key && active.mode === "pinned") {
      // Explicit click-to-close: suppress immediate hover reopen while cursor stays on trigger.
      suppressedKeyRef.current = key;
      setActive(null);
      return;
    }

    // Closed -> pinned, hover-open -> pinned, or pinned-other -> switch & pin.
    suppressedKeyRef.current = null;
    setActive({ key, mode: "pinned", pathname });
  };

  const handleTriggerKeyDown = (
    key: string,
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      clearTimers();
      if (active?.key === key) {
        panelRefs.current[key]?.querySelector<HTMLElement>("a")?.focus();
      } else {
        focusFirstKeyRef.current = key;
        setActive({ key, mode: "pinned", pathname });
      }
      return;
    }

    if (event.key === "Escape" && active?.key === key) {
      event.preventDefault();
      clearTimers();
      suppressedKeyRef.current = key;
      setActive(null);
    }
  };

  const handleItemBlur = (key: string, event: ReactFocusEvent<HTMLLIElement>) => {
    if (
      active?.key === key &&
      !event.currentTarget.contains(event.relatedTarget as Node | null)
    ) {
      clearTimers();
      setActive((current) => (current?.key === key ? null : current));
    }
  };

  const handlePanelClickCapture = (event: ReactMouseEvent<HTMLUListElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a")) {
      closeAll();
    }
  };

  return (
    <ul ref={navRef} className={className}>
      {industifyNav.map((item, idx) => {
        const key = `${item.label}-${item.href}`;
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isOpen = active?.key === key;
        const mode: DropdownStateMode = isOpen ? active.mode : "closed";
        const menuId = `${baseId}-menu-${idx}`;

        if (item.className === "products-nav-item" && item.children) {
          return (
            <ProductsNavItem
              key={key}
              item={item}
              isOpen={isOpen}
              mode={mode}
              menuId={menuId}
              triggerRef={(el) => {
                triggerRefs.current[key] = el;
              }}
              panelRef={(el) => {
                panelRefs.current[key] = el;
              }}
              onItemMouseEnter={() => handleItemMouseEnter(key)}
              onItemMouseLeave={() => handleItemMouseLeave(key)}
              onItemBlur={(e) => handleItemBlur(key, e)}
              onTriggerPointerDown={handleTriggerPointerDown}
              onTriggerMouseEnter={() => handleTriggerMouseEnter(key)}
              onTriggerClick={() => handleTriggerClick(key)}
              onTriggerKeyDown={(e) => handleTriggerKeyDown(key, e)}
              onPanelClickCapture={handlePanelClickCapture}
            />
          );
        }

        if (hasChildren && item.children) {
          const classes = [
            "menu-item-has-children",
            item.className ?? "",
            isOpen ? "is-open" : "",
            mode === "pinned" ? "is-pinned" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li
              key={key}
              className={classes}
              data-dropdown-state={mode}
              onMouseEnter={() => handleItemMouseEnter(key)}
              onMouseLeave={() => handleItemMouseLeave(key)}
              onBlur={(e) => handleItemBlur(key, e)}
            >
              <button
                ref={(el) => {
                  triggerRefs.current[key] = el;
                }}
                type="button"
                className="pm-nav-trigger"
                aria-expanded={isOpen}
                aria-controls={menuId}
                onPointerDown={handleTriggerPointerDown}
                onMouseEnter={() => handleTriggerMouseEnter(key)}
                onClick={() => handleTriggerClick(key)}
                onKeyDown={(e) => handleTriggerKeyDown(key, e)}
              >
                {item.label}
              </button>
              <ul
                id={menuId}
                ref={(el) => {
                  panelRefs.current[key] = el;
                }}
                className={item.subMenuClassName ?? "sub-menu"}
                onClickCapture={handlePanelClickCapture}
              >
                <NavChildren items={item.children} onLinkClick={closeAll} />
              </ul>
            </li>
          );
        }

        const classes = [item.className ?? ""].filter(Boolean).join(" ");
        return (
          <li key={key} className={classes || undefined}>
            <a href={item.href}>{item.label}</a>
          </li>
        );
      })}
    </ul>
  );
}
