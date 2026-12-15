import type { Metadata } from "next";

import BlogsPage from "@/components/features/BlogsPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Blogs & Insights | Prem Industries",
  description:
    "Explore industry perspectives, product innovations, exhibition highlights, and manufacturing stories from Prem Industries India Limited.",
  keywords: [
    "Prem Industries blogs",
    "manufacturing insights India",
    "industrial packaging news India",
    "Prem Industries events",
  ],
  alternates: { canonical: "/blogs" },
};

export default function Page() {
  return (
    <>
      <SeoPageScripts
        route="/blogs"
        title="Blogs & Insights | Prem Industries"
        description="Explore industry perspectives, product innovations, exhibition highlights, and manufacturing stories from Prem Industries India Limited."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
        ]}
      />
      <BlogsPage />
    </>
  );
}

