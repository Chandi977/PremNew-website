import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import catalog from "@/lib/content/product-catalog.json";
import { pdfCopy } from "@/lib/pdf-copy";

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

export function ProductDetailPage({ slug }: { slug: string }) {
  const product = catalog.products.find((item) => item.slug === slug);
  if (!product) notFound();

  const category = catalog.categories.find(
    (entry) => entry.slug === product.category,
  );
  const categoryName = category?.name ?? "Products";
  const isGraphicBanner = product.category === "prempackaging";

  const related = catalog.products
    .filter(
      (item) =>
        item.category === product.category && item.slug !== product.slug,
    )
    .slice(0, 12);

  const paragraphs = product.paragraphs.filter(
    (paragraph, index, list) =>
      paragraph.trim().length > 0 &&
      list.findIndex((item) => item.trim() === paragraph.trim()) === index,
  );

  return (
    <div className="industify-next-body">
      <header
        className={`pm-product-hero ${
          isGraphicBanner ? "pm-product-hero--banner" : "pm-product-hero--photo"
        }`}
      >
        <div className="pm-product-hero-media">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="100vw"
            className={`pm-product-hero-img ${
              isGraphicBanner
                ? "pm-product-hero-img--banner"
                : "pm-product-hero-img--photo"
            }`}
          />
        </div>

        <div className="container pm-product-hero-inner">
          <nav className="pm-product-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <span className="pm-product-breadcrumbs-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li>
                <Link href="/products">Products</Link>
                <span className="pm-product-breadcrumbs-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li>
                <Link href="/products">{categoryName}</Link>
                <span className="pm-product-breadcrumbs-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li>
                <span
                  className="pm-product-breadcrumbs-current"
                  aria-current="page"
                >
                  {product.name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="pm-product-hero-title-wrap">
            <h1 className="pm-product-hero-title">{product.name}</h1>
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

                {product.features.length > 0 && (
                  <div className="fn_cs_check_list">
                    <h3>Product Details</h3>
                    <div className="list">
                      <ul>
                        {product.features.map((feature) => (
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
                        <h3>{product.name}</h3>
                        <p>
                          Discuss this product with Prem Industries India
                          Limited.
                        </p>
                      </div>
                      <div className="link_holder">
                        <Link href="/contact">Contact Us</Link>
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
                    <h3>More in {categoryName}</h3>
                  </div>
                  <div className="list_holder">
                    <ul>
                      {related.map((item) => (
                        <li key={item.slug}>
                          <Link href={`/products/${item.slug}`}>
                            {item.name}
                          </Link>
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
    </div>
  );
}
