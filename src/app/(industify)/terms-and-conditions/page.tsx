import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Terms &amp; Conditions | Prem Industries",
  description: "Welcome to Prem Industries India Limited. These Terms & Conditions govern your use of our website and any services, products, or information provided across our four sectors: Packaging, Retail, Steel, and Construction & Infrastructure. By accessing or using our website or services, you agree to comp",
  keywords: [
    "Prem Industries terms and conditions",
  ],
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/terms-and-conditions"
        title="Terms &amp; Conditions | Prem Industries"
        description="Prem Industries India Limited terms and conditions governing website and service use."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms &amp; Conditions", href: "/terms-and-conditions" },
        ]}
      />
          <div className="prem-asset-banner" style={{ backgroundImage: "url('/terms-and-conditions/banner.webp')" }}>
            <div className="prem-asset-inner"><h1>Terms &amp; Conditions</h1></div>
          </div>







          <div className="prem-policy">
            <div className="prem-policy-inner">
              <p>Welcome to Prem Industries India Limited. These Terms &amp; Conditions govern your use of our website and any services, products, or information provided across our four sectors: Packaging, Retail, Steel, and Construction &amp; Infrastructure. By accessing or using our website or services, you agree to comply with and be bound by these Terms.</p>

              <h2>Use of Services</h2>
              <ol>

                <li><strong>2. Account Registration:</strong> Certain services may require you to create an account. You are responsible for maintaining the confidentiality of your account details and for all activities that occur under your account. You agree to provide accurate, current, and complete information during the registration process.</li>
                <li><strong>3. Prohibited Uses:</strong> You agree not to misuse our services. This includes, but is not limited to, using our website or services for any unlawful purpose, to infringe on others rights, or to distribute harmful software or content.</li>
              </ol>

              <h2>Product and Service Terms</h2>
              <ol>
                <li><strong>1. Packaging Sector:</strong> All orders, deliveries, and warranties related to packaging products are subject to specific terms outlined at the time of purchase or service agreement. Prices and availability are subject to change without notice.</li>
                <li><strong>2. Retail Sector:</strong> Retail transactions, including purchases and returns, are governed by the terms and conditions displayed at the point of sale. Promotions and discounts are subject to specific terms and may change without prior notice.</li>
                <li><strong>3. Steel Sector:</strong> Orders for steel products and related services are governed by contractual agreements that include delivery timelines, payment terms, and warranties. All transactions are subject to applicable industry standards and regulations.</li>
                <li><strong>4. Construction &amp; Infrastructure Sector:</strong> Projects undertaken by our sheet metal division are governed by detailed contracts that outline project scope, timelines, costs, and responsibilities. Any changes to project specifications must be agreed upon in writing.</li>
              </ol>

              <h2>Intellectual Property</h2>
              <p>All content on our website, including text, images, logos, and designs, is the intellectual property of Prem Industries India Limited or its licensors. Unauthorized use, reproduction, or distribution of this content is prohibited.</p>

              <h2>Limitation of Liability</h2>
              <p>Prem Industries India Limited shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of our services or products, except where such liability cannot be excluded under applicable law.</p>

              <h2>Governing Law</h2>
              <p>These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction of the courts.</p>

              <h2>Changes to Terms</h2>
              <p>We reserve the right to modify these Terms at any time. Any changes will be posted on our website, and your continued use of our services constitutes acceptance of the updated Terms.</p>
            </div>
          </div>
    </div>
  );
}
