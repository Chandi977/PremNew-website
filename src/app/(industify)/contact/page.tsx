import type { Metadata } from "next";

import ContactPage from "@/components/features/ContactPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

// Light-theme contact page overrides.
import "@/app/prem.css";

export const metadata: Metadata = {
  title: "Prem Industries Contact Number | Manufacturing Enquiries",
  description:
    "Connect with Prem Industries India Limited for manufacturing enquiries, RFQs, technical discussions and production planning. We are an industrial supplier in Ghaziabad serving B2B buyers, OEMs and manufacturing partners across packaging, sheet metal, injection moulding and steel processing.",
  keywords: [
    "Prem Industries contact number",
    "manufacturing enquiries India",
    "Prem Industries Ghaziabad address",
    "B2B manufacturing enquiries India",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Prem Industries Contact Number | Manufacturing Enquiries",
    description:
      "Connect with Prem Industries India Limited for manufacturing enquiries and production planning across packaging, sheet metal, injection moulding and steel processing.",
    url: "/contact",
    images: ["/contact/hero-desktop.webp"],
  },
  twitter: {
    title: "Prem Industries Contact Number | Manufacturing Enquiries",
    description:
      "Connect with Prem Industries India Limited for manufacturing enquiries and production planning.",
    images: ["/contact/hero-desktop.webp"],
  },
};

export default function Contact() {
  return (
    <>
      <SeoPageScripts
        route="/contact"
        title="Prem Industries Contact Number | Manufacturing Enquiries"
        description="Connect with Prem Industries India Limited for manufacturing enquiries, RFQs, technical discussions and production planning."
        image="/contact/hero-desktop.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
        faq={{
          title: "Frequently Asked Questions — Contact Prem Industries India Limited",
          items: [
            {
              question: "What details should I include when submitting an RFQ or enquiry?",
              answer:
                "To help our engineering and sales teams respond accurately, please include your product category (packaging, sheet metal, injection moulding, or processed steel), material grade or ply requirements, approximate dimensions or CAD drawings, expected order quantity, and target delivery location.",
            },
            {
              question: "How quickly does the Prem Industries team respond to enquiries?",
              answer:
                "Our B2B enquiry desk reviews incoming emails and calls during business hours and typically responds within one business day with next steps, technical clarification, or a quotation timeline.",
            },
            {
              question: "Can I request product samples or prototypes before placing a bulk order?",
              answer:
                "Yes. We support structural sampling for packaging, prototype fabrication for sheet metal components, and trial runs for injection moulded parts so you can validate fit, finish, and performance prior to full-scale production.",
            },
            {
              question: "How do I schedule a plant visit or quality audit at one of your units?",
              answer:
                "Because our four manufacturing units across Ghaziabad, Greater Noida, and Dadri specialize in different divisions, please call or email our team in advance with your preferred date and division of interest so we can confirm the right facility and arrange your visit.",
            },
            {
              question: "Do you supply across India and support export packaging or OEM shipments?",
              answer:
                "Yes. Backed by six warehousing locations in North India and established logistics partners, we deliver pan-India for domestic supply chains and support export-grade packaging and OEM component dispatches.",
            },
          ],
        }}
      />
      <ContactPage />
    </>
  );
}

