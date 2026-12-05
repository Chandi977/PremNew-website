import type { Metadata } from "next";
import { Open_Sans, Rubik } from "next/font/google";
import { CareerPageClient } from "@/components/career/CareerPageClient";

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

export const metadata: Metadata = {
  title: "Careers at Prem Industries",
  description:
    "Build your career with Prem Industries India Limited. Explore career areas across production, quality, engineering, and customer programs.",
  alternates: { canonical: "/career" },
};

export default function CareerPage() {
  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <CareerPageClient />
    </div>
  );
}
