import Link from "next/link";

import type { NavLink } from "@/components/industify/navigation";

type NavAnchorProps = {
  item: NavLink;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: "page";
};

/**
 * Keeps internal and external navigation links in one place so every menu and
 * the site search applies the same new-tab and rel rules.
 */
export function NavAnchor({
  item,
  className,
  onClick,
  ariaCurrent,
}: NavAnchorProps) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {item.label}
        <span className="pm-visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
      onClick={onClick}
      aria-current={ariaCurrent}
    >
      {item.label}
    </Link>
  );
}
