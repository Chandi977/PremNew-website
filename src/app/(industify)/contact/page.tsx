import type { Metadata } from "next";

import { originalMetadata } from "@/components/OriginalPage";

import ContactPage from "@/components/contact/ContactPage";

// Light-theme contact page overrides.
import "@/app/prem.css";

export const metadata: Metadata = {
  ...originalMetadata("/contact"),
  title: "Prem Industries Contact Number | Manufacturing Enquiries",
  description:
    "Connect with Prem Industries India Limited for manufacturing enquiries, RFQs, technical discussions and production planning. We are an industrial supplier in Ghaziabad serving B2B buyers, OEMs and manufacturing partners across packaging, sheet metal, injection moulding and steel processing.",
  alternates: { canonical: "/contact" },
  openGraph: {
    ...originalMetadata("/contact").openGraph,
    title: "Prem Industries Contact Number | Manufacturing Enquiries",
    description:
      "Connect with Prem Industries India Limited for manufacturing enquiries and production planning across packaging, sheet metal, injection moulding and steel processing.",
    url: "/contact",
  },
  twitter: {
    ...originalMetadata("/contact").twitter,
    title: "Prem Industries Contact Number | Manufacturing Enquiries",
    description:
      "Connect with Prem Industries India Limited for manufacturing enquiries and production planning.",
  },
};

export default function Contact() {
  return <ContactPage />;
}
