"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone as PhoneIcon,
  Globe,
  MapPin,
} from "lucide-react";

import "./site-footer.css";

const COMPANY_DESCRIPTION =
  "Established in 1977, Prem Industries India Limited is a diversified manufacturing group delivering innovative packaging, injection moulding, sheet metal and engineering solutions across industries.";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin size={16} strokeWidth={1.6} aria-hidden="true" />,
  Facebook: <Facebook size={16} strokeWidth={1.6} aria-hidden="true" />,
  Instagram: <Instagram size={16} strokeWidth={1.6} aria-hidden="true" />,
};

/**
 * Verified company social profiles only (sourced from Prem Industries'
 * published company profiles). No YouTube profile URL could be verified, so it
 * is intentionally omitted — do not invent placeholder links.
 */
const SOCIAL_LINKS: Array<{
  label: string;
  href: string;
  icon: React.ReactNode;
}> = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/prem-industries-india",
    icon: SOCIAL_ICONS.LinkedIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/premindustriesindia",
    icon: SOCIAL_ICONS.Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/prem_industries_india",
    icon: SOCIAL_ICONS.Instagram,
  },
];

const contactRows = [
  {
    label: "Phone:",
    value: "+91-84472 47227",
    href: "tel:+918447247227",
    icon: <PhoneIcon size={16} strokeWidth={2} aria-hidden="true" />,
    external: false,
  },
  {
    label: "Email",
    value: "info@premindustries.in",
    href: "mailto:info@premindustries.in",
    icon: <Mail size={16} strokeWidth={2} aria-hidden="true" />,
    external: false,
  },
  {
    label: "Website:",
    value: "www.premindustries.in",
    href: "https://www.premindustries.in",
    icon: <Globe size={16} strokeWidth={2} aria-hidden="true" />,
    external: true,
  },
  {
    label: "Location:",
    value: "Ghaziabad, Uttar Pradesh, India",
    href: undefined,
    icon: <MapPin size={16} strokeWidth={2} aria-hidden="true" />,
    external: false,
  },
] as const;

function NavLinkItem({
  label,
  href,
  external,
}: {
  label: string;
  href: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
          aria-label={`${label} (opens in a new tab)`}
        >
          {label}
          <ChevronRight size={12} className="footer-link-chevron" aria-hidden="true" />
        </a>
      </li>
    );
  }
  return (
    <li key={href}>
      <Link
        href={href}
        className="footer-link"
        onClick={() => {}}
      >
        {label}
        <ChevronRight size={12} className="footer-link-chevron" aria-hidden="true" />
      </Link>
    </li>
  );
}

function NavGroup({
  heading,
  links,
}: {
  heading: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <div className="nav-group">
      <h3 className="nav-heading">{heading}</h3>
      <ul className="nav-list">
        {links.map((link, index) => (
          <NavLinkItem key={link.href + "-" + index} label={link.label} href={link.href} external={link.external} />
        ))}
      </ul>
    </div>
  );
}

function AccordionGroup({
  heading,
  links,
}: {
  heading: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="accordion-group">
      <button
        className="accordion-button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`footer-accordion-${heading.toLowerCase().replace(/\s+/g, "-")}`}
      >
        {heading}
        <ChevronRight size={14} className={`accordion-chevron ${open ? "open" : ""}`} aria-hidden="true" />
      </button>
      <div
        id={`footer-accordion-${heading.toLowerCase().replace(/\s+/g, "-")}`}
        className={`accordion-panel ${open ? "open" : ""}`}
      >
        <ul className="nav-list">
          {links.map((link, index) => (
            <NavLinkItem key={link.href + "-" + index} label={link.label} href={link.href} external={link.external} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ResponsiveNavGroup({
  heading,
  links,
}: {
  heading: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <>
      <div className="nav-group-desktop">
        <NavGroup heading={heading} links={links} />
      </div>
      <div className="nav-group-mobile">
        <AccordionGroup heading={heading} links={links} />
      </div>
    </>
  );
}

export function IndustifyFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="prem-footer" aria-label="Footer">
      {/* Decorative angular geometric element (top area) — never overlaps text. */}
      <div className="prem-footer-decoration" aria-hidden="true" />
      {/* Restrained red diagonal accent (bottom-right). */}
      <div className="prem-footer-accent" aria-hidden="true" />

      <div className="prem-footer-inner">
        <div className="prem-footer-columns">
          {/* Column 1 — Brand & Contact (30%) */}
          <div className="prem-footer-col brand-col">
            <div className="footer-brand">
              <Link href="/" className="footer-logo-link" aria-label="Prem Industries India Limited">
                <Image
                  src="/logo.png"
                  alt="Prem Industries India Limited"
                  width={225}
                  height={49}
                  className="footer-logo"
                  unoptimized
                  priority
                />
              </Link>
              <p className="footer-description">{COMPANY_DESCRIPTION}</p>
              <div className="footer-contact">
                {contactRows.map((row) => (
                  <div
                    key={row.label}
                    className="footer-contact-row"
                  >
                    {row.icon}
                    <div className="footer-contact-text">
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.external ? "_blank" : undefined}
                          rel={row.external ? "noopener noreferrer" : undefined}
                          className="footer-contact-value"
                          aria-label={row.label}
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className="footer-contact-value">{row.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="prem-footer-separator" aria-hidden="true" />

          {/* Column 2 — Company & Industries */}
          <div className="prem-footer-col">
            <ResponsiveNavGroup
              heading="Company"
              links={[
                { label: "Home", href: "/" },
                { label: "Company Overview", href: "/about" },
                { label: "Leadership", href: "/leadership" },
                { label: "Our Journey", href: "/about/our-journey" },
                { label: "Growth & Investment", href: "/about/growth-and-investment" },
                { label: "Our Units", href: "/contact#locations" },
                { label: "Our Clients", href: "/clients" },
              ]}
            />
            <ResponsiveNavGroup
              heading="Industries"
              links={[
                { label: "All Industries", href: "/industries" },
                { label: "Consumer Durables & Appliances", href: "/industries#consumer-durables-appliances" },
                { label: "FMCG & Food", href: "/industries#fmcg-food" },
                { label: "Automotive & Mobility", href: "/industries#automotive-mobility" },
                { label: "Electronics & Electrical", href: "/industries#electronics-electrical" },
                { label: "Industrial & Infrastructure", href: "/industries#industrial-infrastructure" },
                { label: "E-commerce & Logistics", href: "/industries#ecommerce-logistics" },
              ]}
            />
          </div>

          {/* Column 3 — Businesses & Media Centre */}
          <div className="prem-footer-col">
            <ResponsiveNavGroup
              heading="Businesses"
              links={[
                { label: "All Businesses", href: "/products" },
                { label: "Packaging", href: "/products/packaging-solutions" },
                { label: "Injection Moulding", href: "/injection-molding" },
                { label: "Sheet Metal", href: "/sheet-metal-components" },
              ]}
            />
            <ResponsiveNavGroup
              heading="Media Centre"
              links={[
                { label: "Blogs & Insights", href: "/blogs" },
                { label: "News & Events", href: "/blogs/aahar-2026-delhi" },
                { label: "Manufacturing Updates", href: "/blogs/manufacturing-updates" },
                { label: "Industries", href: "/industries" },
              ]}
            />
          </div>

          {/* Column 4 — Capabilities & Get in Touch */}
          <div className="prem-footer-col">
            <ResponsiveNavGroup
              heading="Capabilities"
              links={[
                { label: "Infrastructure", href: "/infrastructure" },
                { label: "Manufacturing & Technology", href: "/machinery" },
                { label: "Research & Development", href: "/research-and-development" },
                { label: "Quality & Assurance", href: "/quality" },
                { label: "Awards & Certifications", href: "/awards" },
                { label: "Sustainability", href: "/sustainability" },
              ]}
            />
            <ResponsiveNavGroup
              heading="Get in Touch"
              links={[
                { label: "Contact Us", href: "/contact" },
                { label: "Careers", href: "/career" },
                { label: "Business Enquiry", href: "/contact#enquiry-form" },
              ]}
            />
          </div>
        </div>

        <hr className="prem-footer-divider" />

        <div className="prem-footer-bottom">
          <div className="prem-footer-copyright">
            © {year} Prem Industries India Limited. All rights reserved.
          </div>
          <div className="prem-footer-legal">
            <ul className="prem-footer-legal-list">
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-and-conditions">Terms of Use</Link>
              </li>
              <li>
                <Link href="/sitemap.xml">Sitemap</Link>
              </li>
            </ul>
          </div>
          <div className="prem-footer-social">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="prem-footer-social-link"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
