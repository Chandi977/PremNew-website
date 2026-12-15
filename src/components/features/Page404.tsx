"use client";

import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import "@/styles/components/page404.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-404-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-404-sans",
  display: "swap",
});

export default function Page404() {
  return (
    <article
      className="page404"
      style={{
        "--font-display": rubik.variable,
        "--font-sans": openSans.variable,
      } as React.CSSProperties}
    >
      <section className="page404-hero">
        <div className="page404-shell">
          <h1 className="page404-title">404</h1>
          <h2 className="page404-heading">Page Not Found</h2>
          <p className="page404-lede">
            The page you requested is not available. Explore Prem Industries
            India Limited for manufacturing capability, product solutions, and
            contact details.
          </p>
          <div className="page404-actions">
            <Link href="/" className="page404-btn page404-btn--primary">
              Go to Homepage
            </Link>
            <Link href="/contact" className="page404-btn page404-btn--secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
