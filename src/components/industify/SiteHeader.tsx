import Image from "next/image";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { Suspense } from "react";

import { pdfCopy } from "@/lib/pdf-copy";
import { siteUiCopy } from "@/lib/site-ui-copy";

import { DesktopNavList } from "./DesktopNavList";
import {
  MobileHeaderMenu,
  MobileLogoBarPlaceholder,
} from "./MobileHeaderMenu";
import { SiteSearch } from "./SiteSearch";

function TopPanel() {
  return (
    <div className="industify_fn_toppanel">
      <div className="left_panel">
        <div className="info">
          <a
            href="tel:+918447247227"
            className="pm-top-phone"
            aria-label={`Call Prem Industries at ${pdfCopy.phone}`}
          >
            <PhoneCall size={14} strokeWidth={2} aria-hidden="true" />
            <span>{pdfCopy.phone}</span>
          </a>
        </div>
        <div className="info">
          <a
            href={`https://${pdfCopy.website}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {pdfCopy.website}
          </a>
        </div>
      </div>
    </div>
  );
}

function TollFree({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? "m_toll_free" : "toll_free"}>
      <span className="shape1" />
      <span className="shape2" />
      <span className="shape3" />
      <a
        className="tf_in"
        href="tel:+918447247227"
        aria-label={`Call Prem Industries at ${pdfCopy.phone}`}
      >
        <span className="img_holder pm-call-icon" aria-hidden="true">
          <PhoneCall size={20} strokeWidth={2.2} />
        </span>
        <p>
          <span>{siteUiCopy.footer.phoneLabel}</span> {pdfCopy.phone}
        </p>
      </a>
    </div>
  );
}

export function IndustifyHeader() {
  return (
    <>
      <div className="industify_fn_header">
        <TopPanel />
        <div className="header_inner">
          <div className="menu_logo">
            <Link href="/">
              <Image
                className="desktop_logo"
                src="/logo.png"
                alt={siteUiCopy.common.logoAlt}
                width={200}
                height={147}
                loading="eager"
                priority
              />
              <Image
                className="desktop_logo_dark"
                src="/logo.png"
                alt={siteUiCopy.common.logoAlt}
                width={200}
                height={147}
                loading="eager"
              />
            </Link>
          </div>
          <div className="menu_nav">
            <Suspense fallback={<div className="industify_fn_main_nav vert_nav" />}>
              <DesktopNavList className="industify_fn_main_nav vert_nav" />
            </Suspense>
          </div>
          <div className="pm-desktop-search">
            <SiteSearch variant="desktop" />
          </div>
          <div className="toll_free_lang">
            <TollFree />
          </div>
        </div>
      </div>

      <div className="industify_fn_mobilemenu_wrap">
        <TopPanel />
        <div className="m_toll_free_lang">
          <TollFree mobile />
        </div>
        <Suspense
          fallback={
            <MobileLogoBarPlaceholder logoAlt={siteUiCopy.common.logoAlt} />
          }
        >
          <MobileHeaderMenu logoAlt={siteUiCopy.common.logoAlt} />
        </Suspense>
      </div>

      <div id="industify-fn-loader">
        <div className="fn_loader" />
        <div className="loader-section section-left" />
        <div className="loader-section section-right" />
      </div>
    </>
  );
}
