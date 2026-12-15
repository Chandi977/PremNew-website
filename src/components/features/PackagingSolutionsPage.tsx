import Image from "next/image";
import Link from "next/link";
import {
  Car,
  Cpu,
  MapPin,
  PackageCheck,
  Pill,
  ShoppingCart,
  Store,
  Tv,
  Utensils,
} from "lucide-react";

import { Rubik, Open_Sans } from "next/font/google";

import "@/styles/components/packaging-solutions.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pkg-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pkg-sans",
  display: "swap",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Businesses", href: "/products" },
  { label: "Packaging", href: "/products/packaging-solutions" },
];

const stripMetrics = [
  { value: "50+", label: "Years" },
  { value: "4", label: "Manufacturing Units" },
  { value: "3", label: "Locations" },
  { value: "Integrated", label: "Packaging Capabilities" },
];

const portfolioProducts = [
  {
    title: "Corrugated Boxes",
    href: "/products/corrugated-boxes",
    image: "/Products/PremPackagingProducts/CORRUGATED BOXES.webp",
    alt: "Corrugated boxes manufactured at Prem Industries",
  },
  {
    title: "Flexible Laminates & Pouches",
    href: "/products/flexible-laminates-pouches",
    image: "/Products/PremPackagingProducts/FLEXIBLE LAMINATES & POUCHES.webp",
    alt: "Flexible laminates and pouches",
  },
  {
    title: "Offset Printed Cartons / Folding Cartons",
    href: "/products/offset-printed-cartons-folding-cartons",
    image: "/Products/PremPackagingProducts/OFFSET PRINTED CARTONS.webp",
    alt: "Offset printed cartons and folding cartons",
  },
  {
    title: "Retort Packaging",
    href: "/products/retort-packaging",
    image: "/Products/PremPackagingProducts/RETORT PACKAGING.webp",
    alt: "Retort packaging pouches",
  },
  {
    title: "Luxury Rigid Boxes",
    href: "/products/rigid-boxes",
    image: "/Products/PremPackagingProducts/RIGID BOXES.webp",
    alt: "Luxury rigid boxes",
  },
  {
    title: "Paper Mailer Bags",
    href: "/products/paper-mailer-bags",
    image: "/Products/PremPackagingProducts/PAPER MAILER BAGS.webp",
    alt: "Paper mailer bags",
  },
  {
    title: "BOPP & Paper Tapes",
    href: "/products/packpro-tapes",
    image: "/Products/PremPackagingProducts/PACKPRO TAPES.webp",
    alt: "BOPP and paper tapes",
  },
  {
    title: "Label Stock",
    href: "/products/rollabel-labels",
    image: "/Products/PremPackagingProducts/ROLLABEL LABELS.webp",
    alt: "Label stock rolls",
  },
];

const industriesList = [
  { title: "FMCG", href: "/industries#fmcg-food", Icon: ShoppingCart },
  { title: "Food & Beverage", href: "/industries#fmcg-food", Icon: Utensils },
  { title: "Pharmaceuticals", href: "/industries#fmcg-food", Icon: Pill },
  { title: "Consumer Durables", href: "/industries#consumer-durables-appliances", Icon: Tv },
  { title: "E-commerce & Logistics", href: "/industries#ecommerce-logistics", Icon: PackageCheck },
  { title: "Electronics", href: "/industries#electronics-electrical", Icon: Cpu },
  { title: "Automotive", href: "/industries#automotive-mobility", Icon: Car },
  { title: "Retail", href: "/industries#ecommerce-logistics", Icon: Store },
];

const capabilityBarItems = [
  "Corrugation",
  "Offset Printing",
  "Flexible Film Converting",
  "Lamination",
  "Pouch Making",
  "Rigid Box Finishing",
  "Paper Coating",
  "Tapes (BOPP & Paper)",
  "Label Stock",
];

const qualityControls = [
  {
    title: "Process Control",
    subtitle: "In-line monitoring & standards",
    image: "/quality/process-control.webp",
    alt: "Process control inspection at Prem Industries",
  },
  {
    title: "Material Inspection",
    subtitle: "Raw material verification",
    image: "/quality/material-inspection.webp",
    alt: "Raw material quality inspection",
  },
  {
    title: "In-Process Testing",
    subtitle: "Dimensional & strength checks",
    image: "/quality/in-process-testing.webp",
    alt: "In-process quality testing",
  },
  {
    title: "Dispatch Approval",
    subtitle: "Final batch verification",
    image: "/quality/dispatch-approval.webp",
    alt: "Final dispatch quality approval",
  },
];

const packagingUnits = [
  {
    location: "Ghaziabad, Uttar Pradesh",
    description:
      "Integrated packaging facility for corrugated boxes, printed cartons, laminates and pouches, serving a wide range of industries.",
    image: "/unit/Unit1.webp",
    alt: "Prem Industries Unit 1 packaging facility in Ghaziabad, Uttar Pradesh",
  },
  {
    location: "Greater Noida, Uttar Pradesh",
    description:
      "Advanced manufacturing facility with printing, converting and finishing capabilities for high-quality and value-added packaging.",
    image: "/unit/Unit3.webp",
    alt: "Prem Industries Unit 3 packaging facility in Greater Noida, Uttar Pradesh",
  },
];

const packagingFaqs = [
  {
    question: "What types of packaging do you manufacture?",
    answer:
      "We manufacture corrugated boxes, offset printed and folding cartons, flexible laminates and pouches, retort packaging, luxury rigid boxes, paper and corrugated mailer bags, BOPP and paper tapes, and self-adhesive label stock.",
  },
  {
    question: "Can you develop customised packaging for our products?",
    answer:
      "Yes. Our structural design, prepress, and digital sample-making teams develop custom dimensions, barrier structures, print finishes, and protective inserts tailored to your product and supply chain.",
  },
  {
    question: "Do you support food and pharmaceutical packaging requirements?",
    answer:
      "Yes. Our flexible laminates, pouches, retort packaging, and folding cartons are engineered with food-contact safe materials, multi-layer moisture/oxygen barriers, and controlled production processes.",
  },
  {
    question: "What is your manufacturing capacity?",
    answer:
      "Our packaging operations span multiple specialised units across Ghaziabad and Greater Noida in Uttar Pradesh, supporting high-volume B2B and OEM supply programs with automated corrugation, offset, and converting lines.",
  },
  {
    question: "How can we request a quotation or sample?",
    answer:
      "You can submit your product specifications, dimensions, and quantity requirements through our Contact page or call +91-84472 47227 to connect with our packaging engineering team.",
  },
];

export function PackagingSolutionsPage() {
  return (
    <article className={`pkg-page ${rubik.variable} ${openSans.variable}`}>
      {/* Breadcrumb */}
      <div className="pkg-shell">
        <nav aria-label="Breadcrumb" className="pkg-breadcrumb">
          <ol>
            {breadcrumbItems.map((crumb, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <li key={crumb.label} className="pkg-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="pkg-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* Hero Banner */}
      <header className="pkg-hero">
        <div className="pkg-hero-panel">
          <div className="pkg-hero-panel-inner">
            <h1 className="pkg-hero-heading">PREM PACKAGING</h1>
            <p className="pkg-hero-subheading">
              Integrated Packaging Solutions for Diverse Industries
            </p>
            <p className="pkg-hero-lede">
              A comprehensive packaging partner offering corrugated boxes,
              flexible laminates &amp; pouches, offset printed cartons, rigid
              boxes, tapes and label stock, with end-to-end manufacturing
              capabilities and consistent quality.
            </p>
            <div className="pkg-hero-actions">
              <Link href="/contact" className="pkg-hero-cta">
                Enquire Now
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="https://prempackaging.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pkg-hero-cta-secondary"
              >
                Visit Prem Packaging
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <div className="pkg-hero-media">
          <Image
            src="/home/hero-packaging.webp"
            alt="Prem Packaging manufacturing facility and corrugated production line"
            fill
            priority
            sizes="(max-width: 980px) 100vw, 58vw"
            className="pkg-cover-img"
          />
        </div>
      </header>

      {/* 50+ Years of Excellence Strip */}
      <section className="pkg-excellence" aria-label="Manufacturing heritage">
        <div className="pkg-shell pkg-excellence-inner">
          <div className="pkg-excellence-badge">
            <strong>50+</strong>
            <span>Years</span>
          </div>
          <div className="pkg-excellence-copy">
            <h2>50+ Years of Excellence</h2>
            <p>
              Backed by five decades of manufacturing expertise, Prem Packaging
              delivers reliable, high-quality and scalable packaging solutions
              for a wide range of industries, combining material expertise,
              advanced technology and integrated production capabilities.
            </p>
          </div>
          <dl className="pkg-excellence-metrics">
            {stripMetrics.map((metric) => (
              <div key={metric.label} className="pkg-excellence-metric">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Packaging Solutions Backed by Manufacturing Excellence */}
      <section className="pkg-overview" aria-labelledby="pkg-overview-title">
        <div className="pkg-shell pkg-overview-grid">
          <div className="pkg-overview-media">
            <Image
              src="/unit/Unit1.webp"
              alt="Prem Industries Unit 1 packaging manufacturing facility in Ghaziabad"
              fill
              sizes="(max-width: 980px) 100vw, 48vw"
              className="pkg-cover-img"
            />
          </div>
          <div className="pkg-overview-copy">
            <h2 id="pkg-overview-title" className="pkg-section-heading">
              Packaging Solutions Backed by Manufacturing Excellence
            </h2>
            <span className="pkg-heading-rule" aria-hidden="true" />
            <p>
              Prem Packaging offers a comprehensive range of packaging
              solutions, including corrugated boxes, flexible laminates &amp;
              pouches, offset printed cartons / folding cartons, retort
              packaging, luxury rigid boxes, paper mailer bags, BOPP &amp; paper
              tapes and label stock. With end-to-end manufacturing and stringent
              quality control, we deliver packaging that protects products,
              enhances brand presence and meets the diverse needs of our
              customers across industries.
            </p>
          </div>
        </div>
      </section>

      {/* Our Packaging Portfolio */}
      <section className="pkg-portfolio" aria-labelledby="pkg-portfolio-title">
        <div className="pkg-shell">
          <div className="pkg-centered-head">
            <div className="pkg-centered-title-row">
              <span className="pkg-flank-rule" aria-hidden="true" />
              <h2 id="pkg-portfolio-title" className="pkg-section-heading">
                Our Packaging Portfolio
              </h2>
              <span className="pkg-flank-rule" aria-hidden="true" />
            </div>
            <p>
              A wide and integrated range of packaging solutions, from transit
              to consumer and premium packaging.
            </p>
          </div>

          <div className="pkg-portfolio-grid">
            {portfolioProducts.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="pkg-portfolio-card"
              >
                <div className="pkg-portfolio-media">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 560px) 50vw, (max-width: 980px) 33vw, 25vw"
                    className="pkg-contain-img"
                  />
                </div>
                <div className="pkg-portfolio-body">
                  <h3>{product.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="pkg-portfolio-actions">
            <a
              href="https://prempackaging.com"
              target="_blank"
              rel="noopener noreferrer"
              className="pkg-portfolio-more"
            >
              Read More
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="pkg-industries" aria-labelledby="pkg-industries-title">
        <div className="pkg-shell">
          <div className="pkg-centered-head">
            <div className="pkg-centered-title-row">
              <span className="pkg-flank-rule" aria-hidden="true" />
              <h2 id="pkg-industries-title" className="pkg-section-heading">
                Industries We Serve
              </h2>
              <span className="pkg-flank-rule" aria-hidden="true" />
            </div>
            <p>Packaging solutions that cater to the unique needs of multiple sectors.</p>
          </div>

          <div className="pkg-industries-grid">
            {industriesList.map(({ title, href, Icon }) => (
              <Link key={title} href={href} className="pkg-industry-tile">
                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Integrated Packaging Manufacturing Under One Roof */}
      <section
        className="pkg-capabilities"
        aria-labelledby="pkg-capabilities-title"
      >
        <div className="pkg-shell">
          <div className="pkg-cap-grid">
            <div className="pkg-cap-copy">
              <h2 id="pkg-capabilities-title" className="pkg-section-heading">
                Integrated Packaging Manufacturing Under One Roof
              </h2>
              <span className="pkg-heading-rule" aria-hidden="true" />
              <p>
                From paperboard to printed and finished packs, our advanced
                infrastructure enables end-to-end packaging production with
                precision, consistency and scale.
              </p>
            </div>
            <div className="pkg-cap-media">
              <Image
                src="/sheetmetal/about.webp"
                alt="Integrated packaging manufacturing machinery at Prem Industries"
                fill
                sizes="(max-width: 900px) 100vw, 52vw"
                className="pkg-cover-img"
              />
            </div>
          </div>

          <ul className="pkg-cap-bar" aria-label="Packaging processes">
            {capabilityBarItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quality & Process Control Band */}
      <section className="pkg-quality" aria-labelledby="pkg-quality-title">
        <div className="pkg-shell pkg-quality-inner">
          <div className="pkg-quality-copy">
            <h2 id="pkg-quality-title">Quality &amp; Process Control</h2>
            <p>
              Our packaging systems, processes and manufacturing facilities are
              aligned with disciplined quality and safety standards, ensuring
              reliable and consistent packaging for our customers.
            </p>
          </div>
          <div className="pkg-quality-grid">
            {qualityControls.map((item) => (
              <div key={item.title} className="pkg-quality-card">
                <div className="pkg-quality-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 180px"
                    className="pkg-cover-img"
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Packaging Manufacturing Units */}
      <section className="pkg-units" aria-labelledby="pkg-units-title">
        <div className="pkg-shell">
          <div className="pkg-units-head">
            <h2 id="pkg-units-title" className="pkg-section-heading">
              Our Packaging Manufacturing Units
            </h2>
            <p>
              Strategically located units with modern infrastructure, enabling
              scalable and reliable packaging production.
            </p>
          </div>

          <div className="pkg-units-grid">
            {packagingUnits.map((unit) => (
              <article key={unit.location} className="pkg-unit-card">
                <div className="pkg-unit-media">
                  <Image
                    src={unit.image}
                    alt={unit.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 320px"
                    className="pkg-cover-img"
                  />
                </div>
                <div className="pkg-unit-body">
                  <h3>
                    <MapPin size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>{unit.location}</span>
                  </h3>
                  <p>{unit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Build Your Packaging Project CTA Bar */}
      <section className="pkg-cta-bar" aria-labelledby="pkg-cta-title">
        <div className="pkg-shell pkg-cta-bar-inner">
          <h2 id="pkg-cta-title">Ready to Build Your Packaging Project?</h2>
          <p>
            Discuss your packaging requirements with our team and explore
            customised, scalable and cost-effective solutions.
          </p>
          <Link href="/contact" className="pkg-cta-bar-btn">
            Enquire Now
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="pkg-faqs" aria-labelledby="pkg-faqs-title">
        <div className="pkg-shell pkg-faqs-grid">
          <div className="pkg-faqs-intro">
            <h2 id="pkg-faqs-title" className="pkg-section-heading">
              FAQs
            </h2>
            <span className="pkg-heading-rule" aria-hidden="true" />
            <p>Quick answers to common queries about Prem Packaging.</p>
          </div>
          <div className="pkg-faqs-list">
            {packagingFaqs.map((faq) => (
              <details key={faq.question} className="pkg-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
