"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Open_Sans, Rubik } from "next/font/google";
import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/sections/AboutFirstFold";
import "@/styles/components/contact.css";
import "@/components/common/faq-section.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ct-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ct-sans",
  display: "swap",
});

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CONTACT_EMAIL = "info@premindustries.in";
const CONTACT_PHONE = "+91 84472 47227";
const CONTACT_TEL = "tel:+918447247227";

const BUSINESS_OPTIONS = [
  "Packaging",
  "Sheet metal & components",
  "Injection moulding",
  "Steel trading",
  "Retail",
  "Construction",
  "General enquiry",
] as const;

const CORE_SECTORS = [
  "Packaging",
  "Sheet metal & components",
  "Injection moulding",
  "Steel trading",
  "Retail",
  "Construction",
] as const;

const MANUFACTURING_UNITS = [
  {
    unit: "Unit 1",
    title: "Flexible packaging",
    city: "Ghaziabad",
    address:
      "C-209, Bulandshahar Road, NH-24, near Silver City Mall, Industrial Area, Ghaziabad, Uttar Pradesh 201009",
    image: "/unit/Unit1.webp",
    alt: "Unit 1 Flexible packaging facility in Ghaziabad",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=C-209+Bulandshahar+Road+Industrial+Area+Ghaziabad+Uttar+Pradesh+201009",
  },
  {
    unit: "Unit 2",
    title: "Offset printing",
    city: "Ghaziabad",
    address:
      "Plot No. 22/13 to 22/16, South Side GT Road Industrial Area, Ghaziabad, Uttar Pradesh 201009",
    image: "/unit/Unit-2.webp",
    alt: "Unit 2 Offset printing facility in Ghaziabad",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plot+22+13+South+Side+GT+Road+Industrial+Area+Ghaziabad+Uttar+Pradesh+201009",
  },
  {
    unit: "Unit 3",
    title: "Corrugation",
    city: "Greater Noida",
    address:
      "Plot No. 32, Ecotech-12, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306",
    image: "/unit/Unit3.webp",
    alt: "Unit 3 Corrugation facility in Greater Noida",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plot+32+Ecotech+12+Greater+Noida+Uttar+Pradesh+201306",
  },
  {
    unit: "Unit 4",
    title: "Sheet metal components",
    city: "Dadri",
    address:
      "Opposite Shiv Nadar University, Dadri Bypass Road, Village Chithera, Dadri, Gautam Buddha Nagar, Uttar Pradesh 203207",
    image: "/unit/Unit4.webp",
    alt: "Unit 4 Sheet metal components facility in Dadri",
    caption: "Architect's rendering, company profile",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Village+Chithera+Dadri+Bypass+Road+Gautam+Buddha+Nagar+Uttar+Pradesh+203207",
  },
] as const;

export default function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [business, setBusiness] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "empty" | "success">("idle");

  function handleSelectSector(sector: string) {
    setBusiness(sector);
    const formEl = document.getElementById("enquiry-form");
    formEl?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("empty");
      return;
    }

    const emailSubject = encodeURIComponent(
      `${subject.trim()}${business ? ` — ${business}` : ""}`,
    );
    const emailBody = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : null,
        company.trim() ? `Company: ${company.trim()}` : null,
        business ? `Business / area of interest: ${business}` : null,
        "",
        "Message:",
        message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
    setStatus("success");
  }

  return (
    <main className={`contact-page ${rubik.variable} ${openSans.variable}`}>
      <FirstFoldHero
        as="section"
        className="contact-hero"
        aria-label="Contact Prem Industries"
      >
        <motion.div
          className="contact-hero-bg"
          initial={
            prefersReducedMotion ? false : { scale: 1.04, opacity: 0.88 }
          }
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          <Image
            src="/contact/hero-desktop.webp"
            alt="Prem Industries engineering and manufacturing leadership consultation room overlooking production line"
            fill
            priority
            sizes="100vw"
            className="contact-hero-img contact-hero-img--desktop"
          />
          <Image
            src="/contact/hero-mobile.webp"
            alt="Prem Industries engineering specialist inspecting manufactured components beside production floor"
            fill
            loading="eager"
            sizes="100vw"
            className="contact-hero-img contact-hero-img--mobile"
          />
        </motion.div>

        <div className="contact-shell contact-hero-inner">
          <div className="contact-hero-text">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            >
              Contact <span>Us</span>
            </motion.h1>
            <span className="contact-hero-rule" aria-hidden="true" />
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
            >
              Connect with our manufacturing teams for RFQs, technical
              discussions, development support and production planning.
            </motion.p>
            <motion.a
              className="contact-hero-cta"
              href="#enquiry-form"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            >
              Send an enquiry <span aria-hidden="true">→</span>
            </motion.a>
          </div>
        </div>

        <nav aria-label="Breadcrumb" className="contact-crumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true" className="contact-crumb-sep">
              /
            </li>
            <li aria-current="page">Contact Us</li>
          </ol>
        </nav>
      </FirstFoldHero>

      <AboutSectionReveal>
        <section className="contact-shell contact-section" id="enquiry-form">
          <div className="contact-main-grid">
            <div className="contact-info-col">
              <h2>
                Let’s discuss
                <br />
                your
                <br />
                requirements.
              </h2>
              <p className="contact-info-intro">
                Speak to us about your product, technical needs, manufacturing
                volumes and project timelines. Our team can help you connect
                with the relevant business.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Call us</span>
                  <a className="contact-detail-value" href={CONTACT_TEL}>
                    {CONTACT_PHONE}
                  </a>
                  <p className="contact-detail-sub">
                    Manufacturing and project support
                  </p>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-label">Email us</span>
                  <a
                    className="contact-detail-value"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <p className="contact-detail-sub">
                    Business, RFQ and production enquiries
                  </p>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-label">Head office</span>
                  <p className="contact-detail-address">
                    C-209, Bulandshahar Road Industrial Area, Ghaziabad, Uttar
                    Pradesh 201009, India
                  </p>
                  <a
                    className="contact-inline-link"
                    href={MANUFACTURING_UNITS[0].directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <form
              className="contact-form-card"
              onSubmit={handleSubmit}
              noValidate
            >
              <h3>Send us a message</h3>
              <p className="contact-form-subtitle">
                Share your enquiry and the details of your requirement.
              </p>

              <div className="contact-form-grid">
                <div className="contact-form-field">
                  <label htmlFor="contact-name">
                    Your name <span className="contact-required">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Full name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-email">
                    Your email <span className="contact-required">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-phone">Phone number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-company">Company name</label>
                  <input
                    id="contact-company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Company or organisation"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-business">
                  Business / area of interest
                </label>
                <select
                  id="contact-business"
                  name="business"
                  value={business}
                  onChange={(event) => setBusiness(event.target.value)}
                >
                  <option value="">Select a business or enquiry type</option>
                  {BUSINESS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-subject">
                  Your subject <span className="contact-required">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  placeholder="Briefly describe your enquiry"
                  required
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-message">
                  Message <span className="contact-required">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your product, material, specifications, quantity or project timeline."
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </div>

              <p className="contact-form-required-note">
                * Required fields. Information entered is used only to prepare
                your enquiry.
              </p>

              <div className="contact-form-actions">
                <button className="contact-submit-btn" type="submit">
                  Prepare enquiry <span aria-hidden="true">→</span>
                </button>
                <p className="contact-form-helper">
                  Opens your email client with a pre-filled draft for{" "}
                  {CONTACT_EMAIL}.
                </p>
              </div>

              {status === "empty" ? (
                <p
                  className="contact-form-status is-error"
                  role="status"
                  aria-live="polite"
                >
                  Please fill in your name, email, subject and message.
                </p>
              ) : null}
              {status === "success" ? (
                <p
                  className="contact-form-status"
                  role="status"
                  aria-live="polite"
                >
                  Email draft opened in your mail client.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="contact-dark">
          <div className="contact-shell contact-section contact-sectors-layout">
            <div>
              <h2>Explore our core sectors.</h2>
              <p>
                Select a business to prefill your enquiry and connect with the
                right team.
              </p>
            </div>
            <div className="contact-sectors-grid">
              {CORE_SECTORS.map((sector) => (
                <button
                  key={sector}
                  type="button"
                  className="contact-sector-btn"
                  onClick={() => handleSelectSector(sector)}
                >
                  {sector}
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="contact-shell contact-section" id="locations">
          <div className="contact-locations-head">
            <h2>
              Our manufacturing
              <br />
              locations
            </h2>
            <p>
              Four specialised manufacturing units across Ghaziabad, Greater
              Noida and Dadri, Uttar Pradesh. Find the relevant facility and
              plan your visit.
            </p>
          </div>

          <div className="contact-units-grid">
            {MANUFACTURING_UNITS.map((item, index) => (
              <motion.article
                className="contact-unit-card"
                key={item.unit}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <div className="contact-unit-media">
                  <figure>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={520}
                      height={376}
                      sizes="(max-width: 650px) 100vw, 22vw"
                    />
                  </figure>
                  {"caption" in item && item.caption ? (
                    <p className="contact-unit-caption">{item.caption}</p>
                  ) : null}
                </div>
                <div className="contact-unit-copy">
                  <span className="contact-unit-label">{item.unit}</span>
                  <h3>{item.title}</h3>
                  <span className="contact-unit-city">{item.city}</span>
                  <p className="contact-unit-address">{item.address}</p>
                  <a
                    className="contact-inline-link"
                    href={item.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section
          className="pm-faq-section"
          id="contact-faq"
          aria-labelledby="contact-faq-title"
        >
          <div className="pm-faq-shell">
            <div className="pm-faq-header">
              <span className="pm-faq-eyebrow">Enquiry Support</span>
              <h2 id="contact-faq-title" className="pm-faq-heading">
                Frequently
                <br />
                Asked Questions
              </h2>
            </div>

            <div className="pm-faq-list">
                <details className="pm-faq-item" open>
                  <summary>
                    What details should I include when submitting an RFQ or enquiry?
                  </summary>
                  <div className="pm-faq-answer">
                    <p>
                      To help our engineering and sales teams respond accurately,
                      please include your product category (packaging, sheet
                      metal, injection moulding, or processed steel), material
                      grade or ply requirements, approximate dimensions or CAD
                      drawings, expected order quantity, and target delivery
                      location.
                    </p>
                  </div>
                </details>

                <details className="pm-faq-item">
                  <summary>
                    How quickly does the Prem Industries team respond to enquiries?
                  </summary>
                  <div className="pm-faq-answer">
                    <p>
                      Our B2B enquiry desk reviews incoming emails and calls
                      during business hours and typically responds within one
                      business day with next steps, technical clarification, or
                      a quotation timeline.
                    </p>
                  </div>
                </details>

                <details className="pm-faq-item">
                  <summary>
                    Can I request product samples or prototypes before placing a bulk order?
                  </summary>
                  <div className="pm-faq-answer">
                    <p>
                      Yes. We support structural sampling for packaging,
                      prototype fabrication for sheet metal components, and trial
                      runs for injection moulded parts so you can validate fit,
                      finish, and performance prior to full-scale production.
                    </p>
                  </div>
                </details>

                <details className="pm-faq-item">
                  <summary>
                    How do I schedule a plant visit or quality audit at one of your units?
                  </summary>
                  <div className="pm-faq-answer">
                    <p>
                      Because our four manufacturing units across Ghaziabad,
                      Greater Noida, and Dadri specialize in different
                      divisions, please call or email our team in advance with
                      your preferred date and division of interest so we can
                      confirm the right facility and arrange your visit.
                    </p>
                  </div>
                </details>

                <details className="pm-faq-item">
                  <summary>
                    Do you supply across India and support export packaging or OEM shipments?
                  </summary>
                  <div className="pm-faq-answer">
                    <p>
                      Yes. Backed by six warehousing locations in North India
                      and established logistics partners, we deliver pan-India
                      for domestic supply chains and support export-grade
                      packaging and OEM component dispatches.
                    </p>
                  </div>
                </details>
            </div>
          </div>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="contact-pale">
          <div className="contact-shell contact-section contact-visit-strip">
            <div>
              <h3>Planning a visit?</h3>
              <p>
                Contact our team before visiting a manufacturing unit to confirm
                the appropriate location and arrangements.
              </p>
            </div>
            <div className="contact-visit-actions">
              <a className="contact-visit-btn" href={CONTACT_TEL}>
                Call our team <span aria-hidden="true">→</span>
              </a>
              <a
                className="contact-inline-link"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                Email us <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </AboutSectionReveal>
    </main>
  );
}

