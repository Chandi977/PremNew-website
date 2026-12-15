"use client";

import SectionReveal from "@/components/common/SectionReveal";
import Hero from "@/components/features/hero";
import AboutSection from "@/components/features/about";
import FabricationProcessSection from "@/components/features/fabrication";
import IndustrySegmentsSection from "@/components/features/segments";
import QualityChecklistSection from "@/components/features/quality";
import ServicesSection from "@/components/features/services";
import InjectionCtaSection from "@/components/features/cta";
import InjectionAdvantages from "@/components/features/advantages";
import InjectionContactSection from "@/components/features/contact";
import SustainabilitySection from "@/components/features/sustainability";
import CorporateVideoSection from "@/components/features/corporate";
import ClientSection from "@/components/features/clients";
import FaqBlock from "@/components/common/FaqBlock";

const injectionFaqs = [
  {
    question: "What does Prem's injection moulding plan cover?",
    answer:
      "Plastic Injection Moulding (200 cr.) planned for 2024-2027, delivering high-volume plastic components with controlled tolerances for appliance, consumer, and industrial applications across India.",
  },
  {
    question: "When was Prem Industries India Limited established?",
    answer:
      "Established in 1977, Prem Industries India Limited stands as a pioneering force in the realm of product packaging solutions.",
  },
  {
    question: "What manufacturing footprint does Prem have?",
    answer:
      "Prem Industries operates multiple manufacturing units across Uttar Pradesh and the NCR region, supporting scalable production and disciplined quality assurance.",
  },
  {
    question: "What is Prem's sustainability roadmap?",
    answer:
      "By 2030, we aim to become 100% carbon-free in electrical generation. Solar power plant of 0.5 mW already installed.",
  },
  {
    question: "How can I contact Prem Industries India Limited?",
    answer:
      "Phone: +91-84472 47227. Website: www.premindustries.in.",
  },
];

export default function InjectionMoldingHubPage() {
  return (
    <>
      <div className="intro-shell">
        <SectionReveal>
          <Hero />
        </SectionReveal>
        <SectionReveal>
          <IndustrySegmentsSection />
        </SectionReveal>
        <SectionReveal>
          <FabricationProcessSection />
        </SectionReveal>
        <SectionReveal>
          <QualityChecklistSection />
        </SectionReveal>
        <SectionReveal>
          <ServicesSection />
        </SectionReveal>
        <SectionReveal>
          <AboutSection />
        </SectionReveal>
        <SectionReveal>
          <InjectionCtaSection />
        </SectionReveal>
        <SectionReveal>
          <InjectionAdvantages />
        </SectionReveal>
        <div className="pt-5" />
        <SectionReveal>
          <SustainabilitySection />
        </SectionReveal>
        <SectionReveal>
          <CorporateVideoSection />
        </SectionReveal>
        <SectionReveal>
          <ClientSection />
        </SectionReveal>
        <SectionReveal>
          <InjectionContactSection />
        </SectionReveal>
        <SectionReveal>
          <FaqBlock
            title="Injection Moulding FAQs"
            intro="Find practical answers about our injection moulding capacity, tooling support, quality control systems, OEM program handling, and production planning for repeat manufacturing."
            faqs={injectionFaqs}
          />
        </SectionReveal>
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

