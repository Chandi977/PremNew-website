"use client";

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
      subtitle="Built for Scale. Engineered for Excellence."
      description={lede}
      backgroundImage={heroImage}
      backgroundImageAlt={heroImageAlt}
      breadcrumbs={breadcrumbs}
    />
  );
}
