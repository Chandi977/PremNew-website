import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CapabilityHero } from "@/components/capabilities/CapabilityHero";
import catalog from "@/app/_shared/content/product-catalog.json";
import { pdfCopy } from "@/app/_shared/pdf-copy";
import {
  buildProductGuideFromProps,
  productGuides,
  type ProductGuideContent,
} from "@/app/_shared/product-guides";

import { ProductMotionObserver } from "./ProductMotionObserver";
import { ProductGuide } from "./ProductGuide";
import "./product-detail.css";

function CheckIcon() {
  return (
    <svg
      className="fn__svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 8.5 6.25 11.75 13 4.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export interface ProductDetailViewProps {
  title: string;
  heroSummary?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs: Array<{ label: string; href: string }>;
  paragraphs: string[];
  features: string[];
  featuresHeading?: string;
  cta?: {
    title: string;
    text: string;
    href: string;
    linkLabel?: string;
  };
  related: Array<{ label: string; href: string }>;
  relatedHeading: string;
  isGraphicBanner?: boolean;
  heroVariant?: "product" | "capability";
  guide?: ProductGuideContent;
}

function getHeroSummary(heroSummary?: string, paragraphs: string[] = []): string {
  const source = (heroSummary?.trim() || paragraphs[0]?.trim() || "").replace(/\s+/g, " ");
  if (!source) return "";
  if (source.length <= 220) return source;
  const sentences = source.match(/[^.!?]+[.!?]+/g);
  if (sentences && sentences[0]) {
    const first = sentences[0].trim();
    if (first.length <= 220) return first;
  }
  const clipped = source.slice(0, 217);
  const lastSpace = clipped.lastIndexOf(" ");
  return `${lastSpace > 120 ? clipped.slice(0, lastSpace) : clipped}...`;
}

export function ProductDetailView({
  title,
  heroSummary,
  image,
  imageAlt,
  breadcrumbs,
  paragraphs,
  features,
  featuresHeading = "Product Details",
  cta,
  related,
  relatedHeading,
  isGraphicBanner = false,
  heroVariant = "product",
  guide,
}: ProductDetailViewProps) {
  const cleanParagraphs = paragraphs.filter(
    (paragraph, index, list) =>
      paragraph.trim().length > 0 &&
      list.findIndex((item) => item.trim() === paragraph.trim()) === index,
  );
  const summaryText = getHeroSummary(heroSummary, cleanParagraphs);
  const divisionLabel =
    breadcrumbs.length >= 3 ? breadcrumbs[breadcrumbs.length - 2]?.label : undefined;
  const resolvedGuide =
    heroVariant === "product"
      ? (guide ??
        buildProductGuideFromProps({
          title,
          divisionLabel,
          image,
          imageAlt,
          paragraphs: cleanParagraphs,
          features,
          cta,
          related,
        }))
      : guide;

  return (
    <div className="industify-next-body">
      {heroVariant === "capability" ? (
        <CapabilityHero
          title={title}
          description={summaryText}
          backgroundImage={image ?? "/home/Innovation.jpg"}
          backgroundImageAlt={imageAlt ?? title}
          breadcrumbs={breadcrumbs}
        />
      ) : (
        <header
          className={`pm-product-hero ${
            isGraphicBanner ? "pm-product-hero--banner" : "pm-product-hero--photo"
          }`}
        >
          {image && (
            <div className="pm-product-hero-media">
              <Image
                src={image}
                alt={imageAlt ?? title}
                fill
                priority
                sizes={guide ? "(max-width: 640px) 1300px, 100vw" : "100vw"}
                className={`pm-product-hero-img ${
                  isGraphicBanner
                    ? "pm-product-hero-img--banner"
                    : "pm-product-hero-img--photo"
                }`}
              />
            </div>
          )}

          <div className="container pm-product-hero-inner">
            <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <li key={`${crumb.label}-${crumb.href}`}>
                      {isLast ? (
                        <span
                          className="pm-product-breadcrumbs-current"
                          aria-current="page"
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <>
                          <Link href={crumb.href}>{crumb.label}</Link>
                          <span
                            className="pm-product-breadcrumbs-sep"
                            aria-hidden="true"
                          >
                            /
                          </span>
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="pm-product-hero-title-wrap">
              {divisionLabel && (
                <span className="pm-product-hero-eyebrow">{divisionLabel}</span>
              )}
              <h1 className="pm-product-hero-title">{title}</h1>
              <span className="pm-product-hero-rule" aria-hidden="true" />
              {summaryText && (
                <p className="pm-product-hero-summary">{summaryText}</p>
              )}
            </div>
          </div>
        </header>
      )}

      <ProductMotionObserver />

      {resolvedGuide ? (
        <ProductGuide
          guide={resolvedGuide}
          related={related}
          relatedHeading={relatedHeading}
          badgeSub={
            divisionLabel?.toLowerCase().includes("packag")
              ? "PACK"
              : divisionLabel?.toLowerCase().includes("steel") ||
                  divisionLabel?.toLowerCase().includes("metal")
                ? "STEEL"
                : divisionLabel?.toLowerCase().includes("inject")
                  ? "MOULD"
                  : "PREM"
          }
        />
      ) : (
        <div className="industify_fn_sidebarpage pm-product-sidebarpage">
        <div className="container">
          <div className="s_inner">
            <div className="industify_fn_leftsidebar">
              <div className="industify_fn_service_single">
                <div className="desc_holder pm-reveal">
                  {cleanParagraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={index === 0 ? "product_lede" : undefined}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {features.length > 0 && (
                  <div className="fn_cs_check_list pm-reveal">
                    <h3>{featuresHeading}</h3>
                    <div className="list">
                      <ul>
                        {features.map((feature) => (
                          <li key={feature}>
                            <div className="item">
                              <CheckIcon />
                              <p>{feature}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="fn_cs_call_to_action corner pm-reveal">
                  <div className="container">
                    <div className="cta_holder">
                      <div className="title_holder">
                        <h3>{cta?.title ?? title}</h3>
                        <p>
                          {cta?.text ??
                            "Discuss this product with Prem Industries India Limited."}
                        </p>
                      </div>
                      <div className="link_holder">
                        <Link href={cta?.href ?? "/contact"}>
                          {cta?.linkLabel ?? "Contact Us"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="industify_fn_rightsidebar">
              {related.length > 0 && (
                <div className="service_list_as_function pm-reveal">
                  <div className="title">
                    <h3>{relatedHeading}</h3>
                  </div>
                  <div className="list_holder">
                    <ul>
                      {related.map((item) => (
                        <li key={item.href + item.label}>
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="industify_fn_sidebar pm-reveal">
                <div className="industify_fn_sidebar_in">
                  <div className="widget_block">
                    <div className="industify_fn_widget_estimate">
                      <div className="img_holder">
                        <span className="helper1" />
                        <span className="helper2" />
                        <span className="helper3" />
                        <span className="helper4" />
                        <span className="helper5" />
                        <span className="helper6" />
                        <div
                          className="abs_img"
                          style={{
                            backgroundImage: "url('/home/Innovation.jpg')",
                          }}
                        />
                      </div>
                      <div className="bfwe_inner">
                        <p>{pdfCopy.trading}</p>
                        <Link href="/contact">Request an Estimate</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      )}
    </div>
  );
}

export function ProductDetailPage({ slug }: { slug: string }) {
  const product = catalog.products.find((item) => item.slug === slug);
  if (!product) notFound();

  const category = catalog.categories.find(
    (entry) => entry.slug === product.category,
  );
  const categoryName = category?.name ?? "Products";
  const isGraphicBanner = false;

  const sameCategoryRelated = catalog.products
    .filter(
      (item) =>
        item.category === product.category && item.slug !== product.slug,
    )
    .slice(0, 12)
    .map((item) => ({
      label: item.name,
      href: `/products/${item.slug}`,
    }));

  const related = [...sameCategoryRelated];
  if (related.length < 3 && product.category === "sheetmetal") {
    const steelFallbacks = [
      {
        label: "Sheet Metal Fabrication",
        href: "/sheet-metal-components/sheet-metal-fabrication",
      },
      {
        label: "Coils / Processed Steel",
        href: "/steel-trading/coils-processed-steel",
      },
      {
        label: "Plates & Sheets",
        href: "/steel-trading/plates-sheets",
      },
    ];
    for (const item of steelFallbacks) {
      if (related.length >= 3) break;
      if (!related.some((existing) => existing.href === item.href)) {
        related.push(item);
      }
    }
  }

  return (
    <ProductDetailView
      title={product.name}
      heroSummary={product.short}
      image={product.image}
      imageAlt={product.name}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Products", href: "/products" },
        { label: categoryName, href: "/products" },
        { label: product.name, href: `/products/${product.slug}` },
      ]}
      paragraphs={product.paragraphs}
      features={product.features}
      relatedHeading={`More in ${categoryName}`}
      related={related}
      isGraphicBanner={isGraphicBanner}
      guide={productGuides[slug]}
    />
  );
}
