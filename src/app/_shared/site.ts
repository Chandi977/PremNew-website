// Site-wide configuration. Edit this file to change URLs, identity, shared
// metadata, fonts or the legacy shell assets used across every page.

export const siteConfig = {
  url: "https://premindustries.in",
  name: "Prem Industries India Limited",
  locale: "en_IN",
  metadata: {
    defaultTitle: "Prem Industries India Limited",
    description: "Prem Industries India Limited",
    titleTemplate: "%s",
  },
  icons: {
    icon: {
      url: "/title-logo.png",
      type: "image/png",
      sizes: "111x114",
    },
    apple: {
      url: "/sheetmetal/logo512.png",
      type: "image/png",
      sizes: "512x512",
    },
  },
  fonts: {
    preconnect: "https://fonts.googleapis.com",
    preconnectGstatic: "https://fonts.gstatic.com",
    stylesheet:
      "https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700;0,800;1,300;1,400;1,600;1,700;1,800&family=Rubik:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap",
  },
  legacyShell: {
    stylesheets: ["/css/industify-shell.css"],
    scripts: [
      "jquery.js",
      "justified.js",
      "waypoints.js",
      "countto.js",
      "magnific-popup.js",
      "kenburnsy.js",
      "isotope.js",
      "lightgallery.js",
      "swiper.js",
      "parallax.js",
      "owl-carousel.js",
      "init.js",
    ],
    scriptVersion: "ver=4",
  },
} as const;
