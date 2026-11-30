"use client";

import Image from "next/image";
import Link from "next/link";

import { Rubik, Open_Sans } from "next/font/google";

import "./contact.css";

import "./contact.css";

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

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Contact Us", href: "/contact" },
];

const locations = [
  {
    name: "Unit 1 - Corporate Office",
    address: "C-209, Bulandshahar Road, Industrial Area, Ghaziabad, Uttar Pradesh 201009",
    phone: "+91-84472 47227",
  },
  {
    name: "Unit 2",
    address: "22/12, South Side, G.T. Road Industrial Area, Ghaziabad, Uttar Pradesh 201009",
    phone: "+91-84472 47227",
  },
  {
    name: "Unit 3",
    address: "Plot No. 32, Ecotech-12, Greater Noida, Ghaziabad, Uttar Pradesh 201301",
    phone: "+91-84472 47227",
  },
  {
    name: "Unit 4",
    address: "Opposite Shiv Nadar University, Dadri Bypass Road, Village Chithera, Dadri, Gautam Buddha Nagar, Uttar Pradesh 203207",
    phone: "+91-84472 47227",
  },
];

export default function ContactPage() {
  return (
    <article
      className="contact-page"
      style={{
        "--font-display": rubik.variable,
        "--font-sans": openSans.variable,
      } as React.CSSProperties}
    >
      <nav aria-label="Breadcrumb" className="contact-breadcrumb">
        <ol>
          {breadcrumbItems.map((crumb, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={crumb.label} className="contact-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <>
                    <Link href={crumb.href}>{crumb.label}</Link>
                    <span className="contact-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <section className="contact-hero">
        <div className="contact-shell contact-hero-inner">
          <Image
            src="/contact/banner.jpg"
            alt="Prem Industries contact banner - manufacturing facility"
            fill
            priority
            sizes="100vw"
            className="contact-hero-image"
          />
          <div className="contact-hero-scrim" aria-hidden="true" />
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Contact Us</h1>
            <p className="contact-hero-lede">
              Connect with our manufacturing teams for RFQs, technical
              discussions, development support, and production planning across
              our core sectors.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-shell">
          <div className="contact-inner">
            <div className="contact-map">
              <iframe
                title="Prem Industries location map"
                frameBorder="0"
                scrolling="no"
                style={{ width: "100%", height: "400px" }}
                src="https://maps.google.com/maps?width=100%25&amp;height=400&amp;hl=en&amp;q=C-209%2C+Bulandshahar+Road%2C+Industrial+Area%2C+Ghaziabad%2C+Uttar+Pradesh+201009&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              />
            </div>
            <div className="contact-form-wrap">
              <div className="contact-form-head">
                <h2 className="contact-form-title">Contact Information</h2>
              </div>
              <form
                className="contact-form"
                action="/"
                method="post"
                autoComplete="off"
              >
                <div className="contact-success" data-success="Your message has been received, we will contact you soon." />
                <div className="contact-empty-notice">
                  <span>Please Fill Required Fields</span>
                </div>
                <div className="contact-items">
                  <div className="contact-item">
                    <input id="name" type="text" placeholder="Name" required />
                  </div>
                  <div className="contact-item">
                    <input id="email" type="email" placeholder="Email" required />
                  </div>
                  <div className="contact-item">
                    <textarea id="message" placeholder="Message" required />
                  </div>
                  <div className="contact-item contact-send">
                    <a id="send_message" href="#" className="contact-send-btn">
                      Send Message
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-locations">
        <div className="contact-shell">
          <h2 className="contact-locations-title">Our Locations</h2>
          <span className="contact-heading-rule" aria-hidden="true" />
          <ul className="contact-location-list">
            {locations.map((loc) => (
              <li key={loc.name} className="contact-location-item">
                <div className="contact-location-media" aria-hidden="true">
                  <Image
                    src="/svg/location.svg"
                    alt=""
                    width={24}
                    height={24}
                    priority
                  />
                </div>
                <div className="contact-location-content">
                  <h3 className="contact-location-name">{loc.name}</h3>
                  <ul className="contact-location-details">
                    <li>{loc.address}</li>
                    <li>
                      Phone:{" "}
                      <a href={`tel:+918447247227`}>{loc.phone}</a>
                    </li>
                    <li>
                      Website:{" "}
                      <a
                        href="https://www.premindustries.in"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        www.premindustries.in
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
