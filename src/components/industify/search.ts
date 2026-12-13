import { industifyNav, type NavItem } from "@/components/industify/navigation";

export type SiteSearchItem = {
  label: string;
  href: string;
  category: string;
  keywords: string;
  external?: boolean;
};

const indexNavItem = (item: NavItem): SiteSearchItem[] => {
  const parent: SiteSearchItem = {
    label: item.label,
    href: item.href,
    category: "Main navigation",
    keywords: item.label,
  };

  if (!item.children) return [parent];

  const children = item.children.flatMap<SiteSearchItem>((child) => {
    if (child.kind === "group") {
      const directLinks = child.links.map<SiteSearchItem>((entry) => {
        if (entry.kind === "text") {
          return {
            label: entry.label,
            href: entry.label,
            external: false,
            category: child.heading,
            keywords: `${child.heading} ${entry.label}`,
          };
        }
        return {
          label: entry.label,
          href: entry.href,
          external: entry.external,
          category: child.heading,
          keywords: `${child.heading} ${entry.label}`,
        };
      });

      const subGroupLinks = (child.subGroups ?? []).flatMap((subGroup) =>
        subGroup.links
          .filter((entry) => entry.kind !== "text")
          .map<SiteSearchItem>((entry) => ({
            label: entry.label,
            href: entry.href,
            external: entry.external,
            category: `${child.heading} · ${subGroup.heading}`,
            keywords: `${child.heading} ${subGroup.heading} ${entry.label}`,
          })),
      );

      return [...directLinks, ...subGroupLinks];
    }

    return [
      {
        label: child.label,
        href: child.href,
        external: child.external,
        category: item.label,
        keywords: `${item.label} ${child.label}`,
      },
    ];
  });

  return [parent, ...children];
};

const searchOnlyLinks: SiteSearchItem[] = [
  {
    label: "Prem Industries at AAHAR 2026",
    href: "/blogs/aahar-2026-delhi",
    category: "Blogs & Events",
    keywords: "AAHAR 2026 Bharat Mandapam New Delhi exhibition event",
  },
  {
    label: "Manufacturing Updates",
    href: "/blogs/manufacturing-updates",
    category: "Blogs & Events",
    keywords: "manufacturing updates packaging chimney industry news",
  },
];

export const siteSearchItems: SiteSearchItem[] = Array.from(
  new Map(
    [...industifyNav.flatMap(indexNavItem), ...searchOnlyLinks].map((item) => [
      item.href,
      item,
    ]),
  ).values(),
);
