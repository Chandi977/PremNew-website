"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { AboutSectionReveal } from "@/components/about/AboutFirstFold";
import catalog from "@/app/_shared/content/product-catalog.json";

import "./products-page.css";

export default function ProductsPage() {
  const reduced = useReducedMotion();
  const categories = catalog.categories.map((category) => {
    const products = catalog.products.filter(
      (item) => item.category === category.slug,
    );
    return { category, products };
  });

  return (
    <div className="industify-next-body products-page">
      <header className="products-hero">
        <Image
          src="/img/products/home-hero-packaging.jpg"
          alt="Prem Industries packaging facility"
          fill
          priority
          sizes="100vw"
          className="products-hero-image"
        />
        <div className="products-hero-scrim" aria-hidden="true" />
        <div className="products-hero-accent" aria-hidden="true" />
        <div className="products-hero-inner">
          <nav aria-label="Breadcrumb" className="products-breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <span className="products-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li>
                <span aria-current="page">Products</span>
              </li>
            </ol>
          </nav>
          <h1 className="products-hero-title">Products</h1>
          <p className="products-hero-lede">
            Prem Industries manufactures packaging, sheet metal components,
            plastic injection moulding products and processed steel across
            vertically integrated facilities in North India. Explore our
            product groups below; each links to a detailed product page with
            photography, specifications and enquiry options.
          </p>
        </div>
      </header>

      <main className="products-main">
        {categories.map(({ category, products }) => (
          <section
            key={category.slug}
            className="products-category-section"
            id={`products-${category.slug}`}
          >
            <div className="products-shell">
              <AboutSectionReveal>
                <div className="products-category-head">
                  <h2 className="products-category-title">{category.name}</h2>
                  <p className="products-category-description">
                    {category.description}
                  </p>
                </div>
              </AboutSectionReveal>
              <ul className="products-grid">
                {products.map((product, index) =>
                  reduced ? (
                    <li key={product.slug} className="products-grid-item">
                      <Link
                        href={`/products/${product.slug}`}
                        className="products-tile"
                      >
                        <div className="products-tile-media">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                            className="products-tile-img"
                          />
                        </div>
                        <div className="products-tile-body">
                          <h3 className="products-tile-title">{product.name}</h3>
                          <p className="products-tile-short">{product.short}</p>
                        </div>
                      </Link>
                    </li>
                  ) : (
                    <motion.li
                      key={product.slug}
                      className="products-grid-item"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.5,
                        delay: Math.min((index % 3) * 0.07, 0.18),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="products-tile"
                      >
                        <div className="products-tile-media">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1250px) 40vw, 30vw"
                            className="products-tile-img"
                          />
                        </div>
                        <div className="products-tile-body">
                          <h3 className="products-tile-title">{product.name}</h3>
                          <p className="products-tile-short">{product.short}</p>
                        </div>
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
