"use client";

import Link from "next/link";

import {
  CapabilityHero,
  type CapabilityBreadcrumbItem,
} from "@/components/capabilities/CapabilityHero";

export function InfrastructureHero({
  title,
  lede,
  heroImage,
  heroImageAlt,
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Infrastructure", href: "/infrastructure" },
  ],
}: {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
  breadcrumbs?: CapabilityBreadcrumbItem[];
}) {
  return (
    <CapabilityHero
      title={title}
      subtitle="Industrial Manufacturing"
      description={lede}
      backgroundImage={heroImage}
      backgroundImageAlt={heroImageAlt}
      breadcrumbs={breadcrumbs}
      existingActions={
        <Link className="ind3-hero-cta" href="#infra-facilities">
          <span>Explore Our Capabilities</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    />
  );
}
