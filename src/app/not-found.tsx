import type { Metadata } from "next";

import Page404 from "@/components/errors/Page404";
import IndustifySiteShell from "@/components/industify/SiteShell";

export const metadata: Metadata = {
  title: "404 Page Not Found | Prem Industries",
  description: "The page you requested is not available.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <IndustifySiteShell>
      <Page404 />
    </IndustifySiteShell>
  );
}
