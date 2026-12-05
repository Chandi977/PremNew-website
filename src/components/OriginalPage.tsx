import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOriginalPage, originalPages } from "@/lib/content/original-pages";

export function OriginalPage({ route }: { route: string }) {
  const page = getOriginalPage(route);
  if (!page) notFound();

  return (
    <div
      className="industify-next-body"
      // The template markup is injected verbatim; the browser normalizes it
      // (void tags, entities) before React hydrates, so suppress that diff.
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: page.html }}
    />
  );
}

export function originalMetadata(route: string): Metadata {
  const page = getOriginalPage(route);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: route },
    ...(route === "/404-page"
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export function staticParamsFor(prefix: string) {
  return Object.keys(originalPages)
    .filter((route) => route.startsWith(prefix))
    .map((route) => ({ slug: route.slice(prefix.length) }));
}

// The canonical original-template routes were generated with their final URLs,
// so they can all be prerendered by the single catch-all route.
export function staticRouteParams() {
  return Object.keys(originalPages)
    .filter(
      (route) =>
        route !== "/" &&
        route !== "/404-page" &&
        // /about, /clients, and /career are served by dedicated React routes.
        route !== "/about" &&
        route !== "/clients" &&
        route !== "/career" &&
        !route.startsWith("/products"),
    )
    .map((route) => ({ slug: route.slice(1).split("/") }));
}
