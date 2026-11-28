import Image from "next/image";
import Link from "next/link";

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

export interface BusinessDetailPageProps {
  title: string;
  image: string;
  imageAlt: string;
  breadcrumbs: Array<{ label: string; href: string }>;
  paragraphs: string[];
  features: string[];
  featuresHeading?: string;
  cta: {
    title: string;
    text: string;
    href: string;
    linkLabel?: string;
  };
  related: Array<{ label: string; href: string }>;
  relatedHeading?: string;
  estimateText: string;
}

export function BusinessDetailPage({
  title,
  image,
  imageAlt,
  breadcrumbs,
  paragraphs,
  features,
  featuresHeading = "Division Details",
  cta,
  related,
  relatedHeading = "More in this division",
  estimateText,
}: BusinessDetailPageProps) {
  return (
    <div className="industify-next-body">
      <header className="pm-product-hero pm-product-hero--photo">
        <div className="pm-product-hero-media">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="pm-product-hero-img pm-product-hero-img--photo"
          />
        </div>

        <div className="container pm-product-hero-inner">
          <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href}>
                  {index < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span
                        className="pm-product-breadcrumbs-sep"
                        aria-hidden="true"
                      >
                        /
                      </span>
                    </>
                  ) : (
                    <span
                      className="pm-product-breadcrumbs-current"
                      aria-current="page"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="pm-product-hero-title-wrap">
            <h1 className="pm-product-hero-title">{title}</h1>
          </div>
        </div>
      </header>

      <div className="industify_fn_sidebarpage pm-product-sidebarpage">
        <div className="container">
          <div className="s_inner">
            <div className="industify_fn_leftsidebar">
              <div className="industify_fn_service_single">
                <div className="desc_holder">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={index === 0 ? "product_lede" : undefined}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {features.length > 0 && (
                  <div className="fn_cs_check_list">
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

                <div className="fn_cs_call_to_action corner">
                  <div className="container">
                    <div className="cta_holder">
                      <div className="title_holder">
                        <h3>{cta.title}</h3>
                        <p>{cta.text}</p>
                      </div>
                      <div className="link_holder">
                        <Link href={cta.href}>
                          {cta.linkLabel ?? "Contact Us"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="industify_fn_rightsidebar">
              {related.length > 0 && (
                <div className="service_list_as_function">
                  <div className="title">
                    <h3>{relatedHeading}</h3>
                  </div>
                  <div className="list_holder">
                    <ul>
                      {related.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="industify_fn_sidebar">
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
                            backgroundImage: "url('/img/widget/1.jpg')",
                          }}
                        />
                      </div>
                      <div className="bfwe_inner">
                        <p>{estimateText}</p>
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
    </div>
  );
}
