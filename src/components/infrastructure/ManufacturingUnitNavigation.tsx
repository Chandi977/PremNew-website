"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { manufacturingUnits } from "./data";

export function ManufacturingUnitNavigation() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0% -60% 0%", threshold: 0 },
    );

    manufacturingUnits.forEach((unit) => {
      const el = document.getElementById(unit.anchor);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="infra-unit-nav" aria-label="Manufacturing units navigation">
      <div className="infra-unit-nav-track">
        {manufacturingUnits.map((unit) => (
          <Link
            key={unit.id}
            href={`#${unit.anchor}`}
            className={`infra-unit-nav-link${activeId === unit.anchor ? " is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              const target = document.getElementById(unit.anchor);
              if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
          >
            {unit.number}
          </Link>
        ))}
      </div>
    </nav>
  );
}
