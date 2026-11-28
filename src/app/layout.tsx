import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.metadata.defaultTitle,
    template: siteConfig.metadata.titleTemplate,
  },
  description: siteConfig.metadata.description,
  icons: siteConfig.icons,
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
        <link rel="preconnect" href={siteConfig.fonts.preconnect} />
        <link
          rel="preconnect"
          href={siteConfig.fonts.preconnectGstatic}
          crossOrigin="anonymous"
        />
        <link href={siteConfig.fonts.stylesheet} rel="stylesheet" />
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
