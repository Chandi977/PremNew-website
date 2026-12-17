import type { Metadata, Viewport } from "next";

import { organizationSchema, websiteSchema } from "@/components/common/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: {
    default: "Prem Industries India Limited",
    template: "%s",
  },
  description: "Prem Industries India Limited",
  icons: {
    icon: { url: "/favicon-logo.png", type: "image/png", sizes: "128x128" },
    apple: { url: "/sheetmetal/logo512.webp", type: "image/webp", sizes: "512x512" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Rubik:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {/* Site-wide Organization + WebSite schema for SEO + AEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
      </head>
      {/* Legacy pages ship a full-screen preloader that init.js removes on the
          window load event. That script can load after the event has already
          fired, leaving the overlay stuck, so start with it dismissed. */}
      <body className="preloader_loaded" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
