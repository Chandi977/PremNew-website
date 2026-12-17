"use client";

import InjectionHero from "@/components/features/InjectionHero";
import InjectionAbout from "@/components/features/InjectionAbout";
import InjectionMachineRange from "@/components/features/InjectionMachineRange";
import IndustrySegmentsSection from "@/components/features/segments";
import QualityChecklistSection from "@/components/features/quality";
import ServicesSection from "@/components/features/services";
import InjectionCtaSection from "@/components/features/cta";
import InjectionAdvantages from "@/components/features/advantages";
import InjectionContactSection from "@/components/features/contact";
import CertificationsSection from "@/components/features/certifications";
import FaqBlock from "@/components/common/FaqBlock";

const injectionFaqs = [
  {
    question: "What type of injection moulding programs do you support?",
    answer:
      "We support medium and high-volume injection moulding programs for industrial and consumer categories with process-focused production control and repeatability.",
  },
  {
    question: "How do you maintain quality consistency in moulded parts?",
    answer:
      "Documented process checks, dimensional inspection, material verification, and controlled production parameters help maintain consistent part quality across repeat batches.",
  },
  {
    question: "Can Prem Industries India Limited support production scale-up requirements?",
    answer:
      "Yes. Our press range from 160 to 3000 tons and multi-unit manufacturing footprint support planned scale-up for medium and high-volume OEM programs.",
  },
  {
    question: "Which industries do your moulded components serve?",
    answer:
      "Our moulded components serve automotive, consumer durables, e-commerce and logistics, packaging, commercial solutions, industrial products, white goods, and material handling applications.",
  },
  {
    question: "Do you support tooling and new product development?",
    answer:
      "Yes. We support mould design review, DFM input, tool engineering, preventive tool maintenance, and production planning for new and repeat programs.",
  },
];

export default function InjectionMoldingHubPage() {
  return (
    <>
      <div className="intro-shell">
        <InjectionHero />
        <IndustrySegmentsSection />
        <InjectionMachineRange />
        <QualityChecklistSection />
        <ServicesSection />
        <InjectionAbout />
        <CertificationsSection />
        <InjectionCtaSection />
        <InjectionAdvantages />
        <InjectionContactSection />
        <FaqBlock
          title="Injection Moulding FAQs"
          intro="Find practical answers about our injection moulding capacity, tooling support, quality control systems, OEM program handling, and production planning for repeat manufacturing."
          faqs={injectionFaqs}
        />
      </div>

      <style jsx>{`
        .intro-shell {
          width: 100%;
          overflow-x: clip;
        }

        .intro-shell :global(.hero-text) {
          animation: heroTextFadeUp 0.7s ease-out both;
        }

        @keyframes heroTextFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-shell :global(.hero-text) {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

