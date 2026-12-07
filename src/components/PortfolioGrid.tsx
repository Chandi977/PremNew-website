"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/app/_shared/data";
import { projectCategories } from "@/app/_shared/data";

const filterMap: Record<string, string> = {
  "All Projects": "*",
  "Aerospace": "aerospace",
  "Car Industry": "car_industry",
  "Construction": "construction",
  "Gas and Oil": "gas_and_oil",
  "Machinery": "machinery",
};

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All Projects");
  const activeSlug = filterMap[active];
  const filtered = activeSlug === "*" ? projects : projects.filter((p) => p.categorySlug === activeSlug || (activeSlug === "aerospace" && p.categorySlug === "aerospace"));

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              active === cat ? "bg-accent text-white" : "bg-surface text-ink-muted border border-line hover:text-accent hover:border-accent/40"
            }`}
            aria-pressed={active === cat}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <Link key={project.slug} href={`/portfolio/${project.slug}`} className="group block border border-line bg-surface">
            <div className="relative aspect-[4/3] overflow-hidden bg-bg-dark">
              <Image src={project.image} alt={project.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{project.category}</p>
              <h3 className="mt-2 font-display text-xl font-semibold uppercase leading-tight text-ink transition-colors group-hover:text-accent">{project.title}</h3>
              <span className="mt-4 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                View More
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
