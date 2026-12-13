import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Privacy Policy | Prem Industries",
  description: "Prem Industries India Limited is committed to protecting the privacy and confidentiality of the personal information we collect from our customers, clients, employees, and business partners. This Privacy Policy outlines how we handle, store, and process personal information across our four key secto",
  keywords: [
    "Prem Industries privacy policy",
  ],
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/privacy-policy"
        title="Privacy Policy | Prem Industries"
        description="Prem Industries India Limited privacy policy covering personal information handling, storage, and processing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />
          <div className="prem-asset-banner" style={{ backgroundImage: "url('/privacy/banner.webp')" }}>
            <div className="prem-asset-inner"><h1>Privacy Policy</h1></div>
          </div>







          <div className="prem-policy">
            <div className="prem-policy-inner">
              <p>Prem Industries India Limited is committed to protecting the privacy and confidentiality of the personal information we collect from our customers, clients, employees, and business partners. This Privacy Policy outlines how we handle, store, and process personal information across our our packaging and sheet metal divisions.</p>

              <h2>Information We Collect</h2>
              <p>We may collect personal information such as name, contact details, email addresses, job titles, and other relevant data when you interact with us through our website, customer service, or business transactions. For employees, we may also collect additional information, such as identification numbers, financial details, and employment history.</p>

              <h2>How We Use Your Information</h2>
              <p>The personal information we collect is used for various purposes, including:</p>
              <p>In addition, we may use your information for internal record-keeping, compliance with legal obligations, and to protect our rights and interests.</p>
              <ol>
                <li><strong>1. Packaging Sector:</strong> To process orders, manage customer relationships, and improve our products and services.</li>
                <li><strong>2. Retail Sector:</strong> To manage sales transactions, enhance customer service, and tailor marketing efforts to your preferences.</li>
                <li><strong>3. Steel Sector:</strong> To facilitate business operations, ensure the timely delivery of products, and maintain robust supply chain management.</li>
                <li><strong>4. Construction &amp; Infrastructure Sector:</strong> To manage projects, communicate with stakeholders, and ensure compliance with regulatory requirements.</li>
              </ol>

              <h2>Data Security</h2>
              <p>We implement stringent security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. Our systems are regularly updated and monitored to ensure data integrity and confidentiality.</p>

              <h2>Data Sharing and Disclosure</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. However, we may share your information with trusted partners and service providers who assist us in operating our business, provided they agree to keep your information confidential. We may also disclose your information when required by law or to protect our legal rights.</p>

              <h2>Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal information held by us. If you wish to exercise these rights or have any concerns about how we handle your data, please contact us at +91-84472 47227.</p>

              <h2>Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any changes will be posted on our website, and we encourage you to review this policy periodically.</p>
            </div>
          </div>
    </div>
  );
}
