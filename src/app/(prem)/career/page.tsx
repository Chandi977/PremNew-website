import type { Metadata } from "next";
import { Open_Sans, Rubik } from "next/font/google";
import { CareerPageClient } from "@/components/features/CareerPageClient";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-career-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-career-sans",
  display: "swap",
});

const route = "/career" as const;

export const metadata: Metadata = {
  title: "Careers at Prem Industries",
  description:
    "Build your career with Prem Industries India Limited. Explore career areas across production, quality, engineering, and customer programs.",
  keywords: [
    "careers at Prem Industries",
    "Prem Industries jobs India",
    "manufacturing careers Ghaziabad",
    "Prem Industries recruitment",
    "industrial manufacturing careers India",
  ],
  alternates: { canonical: "/career" },
};

export default function CareerPage() {
  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route={route}
        title="Careers at Prem Industries"
        description="Build your career with Prem Industries India Limited. Explore career areas across production, quality, engineering, and customer programs."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/career" },
        ]}
      />
      <CareerPageClient />
    </div>
  );
}

