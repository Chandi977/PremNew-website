"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";
import "./career-page.css";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CareerRole {
  title: string;
  description: string;
}

const CULTURE_PILLARS = [
  {
    title: "Structured execution",
    description:
      "Work in a process-driven industrial environment where clarity, accountability and quality matter.",
  },
  {
    title: "Cross-functional exposure",
    description:
      "Collaborate across manufacturing, OEM support, operations and engineering.",
  },
  {
    title: "Practical learning",
    description:
      "Develop through technical problem-solving, shared expertise and everyday improvement.",
  },
  {
    title: "Long-term growth",
    description:
      "Contribute to an evolving manufacturing business focused on customer relationships and innovation.",
  },
] as const;

const CAREER_ROLES: readonly CareerRole[] = [
  {
    title: "Production & Operations",
    description:
      "Shop-floor planning, production execution, dispatch and day-to-day manufacturing coordination.",
  },
  {
    title: "Quality & Process",
    description:
      "Inspection, process control, traceability, documentation and continuous improvement.",
  },
  {
    title: "Engineering & Tooling",
    description:
      "Development support, equipment readiness, maintenance planning and production problem-solving.",
  },
  {
    title: "Sales & Customer Programs",
    description:
      "Quotations, customer onboarding, coordination and long-term account development.",
  },
] as const;

const HIRING_STEPS = [
  {
    number: "01",
    title: "Share your profile",
    description:
      "Send your CV with your area of interest and relevant experience.",
  },
  {
    number: "02",
    title: "Profile review",
    description:
      "The team considers experience, technical strengths and business requirements.",
  },
  {
    number: "03",
    title: "Discussion & next steps",
    description:
      "Shortlisted candidates are contacted for further evaluation and discussion.",
  },
] as const;

const ROLE_OPTIONS = [
  "Production & Operations",
  "Quality & Process",
  "Engineering & Tooling",
  "Sales & Customer Programs",
  "Other / general interest",
] as const;

export function CareerPageClient() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function handleSelectRole(selectedRole: string) {
    setRole(selectedRole);
    const applySection = document.getElementById("apply");
    applySection?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      "Dear Prem Industries team,",
      "",
      `I would like to express my interest in ${role}.`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Relevant experience: ${experience}`,
      "",
      "Please find my CV attached (attach before sending).",
      "",
      "Regards,",
      name,
    ].join("\n");

    setStatusMessage(
      "Email draft requested. Please attach your CV before sending.",
    );

    const subject = encodeURIComponent(`Career interest: ${role}`);
    const encodedBody = encodeURIComponent(body);
    window.location.href = `mailto:info@premindustries.in?subject=${subject}&body=${encodedBody}`;
  }

  return (
    <main className="career-page">
      <FirstFoldHero
        as="section"
        className="career-hero"
        aria-label="Careers at Prem Industries"
      >
        <motion.div
          className="career-hero-bg"
          initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          <Image
            src="/img/consistency-v2/journey-02-automated-corrugated-board-production-line.jpg"
            alt="Manufacturing floor at Prem Industries"
            fill
            priority
            sizes="100vw"
          />
        </motion.div>

        <div className="career-shell career-hero-inner">
          <div className="career-hero-text">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            >
              Careers at <span>Prem</span>
            </motion.h1>
            <span className="career-hero-rule" aria-hidden="true" />
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
            >
              Build your career with Prem Industries. Bring your skills to a
              diversified manufacturing business where practical ideas become
              real solutions.
            </motion.p>
            <motion.a
              className="career-light-button"
              href="#career-paths"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            >
              Explore career paths <span aria-hidden="true">→</span>
            </motion.a>
          </div>
        </div>

        <nav aria-label="Breadcrumb" className="career-crumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true" className="career-crumb-sep">
              /
            </li>
            <li aria-current="page">Careers</li>
          </ol>
        </nav>
      </FirstFoldHero>

      <AboutSectionReveal>
        <section className="career-shell career-section career-intro-layout">
          <div>
            <h2>
              Build what matters.
              <br />
              Grow with Prem.
            </h2>
            <p>
              At Prem Industries India Limited, people are central to our work.
              We bring together talented individuals who share our commitment to
              innovation, quality and customer success.
            </p>
            <p>
              Across packaging, sheet metal and industrial manufacturing, our
              teams work together to solve practical challenges, improve
              processes and develop solutions for customers. We value long-term
              contribution and collaboration across disciplines.
            </p>
            <a className="career-text-link" href="#work-culture">
              Discover our work culture <span aria-hidden="true">→</span>
            </a>
          </div>
          <figure className="career-cut">
            <Image
              src="/img/consistency-v2/research-10-quality-specialists-inspecting-packaging.jpg"
              alt="Quality and production specialists inspecting packaging at Prem Industries"
              width={900}
              height={660}
              sizes="(max-width: 650px) 100vw, 48vw"
            />
            <figcaption>Quality and production collaboration.</figcaption>
          </figure>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="career-pale" id="work-culture">
          <div className="career-shell career-section career-culture-band">
            <div>
              <h2>A culture built around contribution.</h2>
              <p>
                Our work environment brings people, production and customer
                needs together.
              </p>
            </div>
            <div className="career-culture-list">
              {CULTURE_PILLARS.map((pillar, index) => (
                <motion.article
                  key={pillar.title}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: EASE_OUT,
                  }}
                >
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </AboutSectionReveal>

      <section
        className="career-shell career-section career-section-paths"
        id="career-paths"
      >
        <AboutSectionReveal>
          <div className="career-section-head">
            <h2>
              Find where you
              <br />
              can contribute.
            </h2>
            <p>
              Explore core career disciplines across our operations. These are
              areas of interest, not a list of currently confirmed vacancies.
            </p>
          </div>
        </AboutSectionReveal>

        <div className="career-paths">
          <div className="career-paths-media">
            <figure className="career-cut">
              <Image
                src="/img/consistency-v2/infrastructure-17-warehouse-and-quality.jpg"
                alt="Manufacturing and warehouse operations at Prem Industries"
                width={800}
                height={678}
                sizes="(max-width: 650px) 100vw, 40vw"
              />
              <figcaption>Manufacturing and fabrication.</figcaption>
            </figure>
            <figure className="career-media-second">
              <Image
                src="/img/consistency-v2/research-05-prem-quality-testing-laboratory.jpg"
                alt="Quality testing laboratory at Prem Industries"
                width={800}
                height={444}
                sizes="(max-width: 650px) 100vw, 35vw"
              />
              <figcaption>Quality and technical operations.</figcaption>
            </figure>
          </div>

          <div>
            {CAREER_ROLES.map((item, index) => (
              <motion.article
                className="career-role"
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <button
                  type="button"
                  className="career-role-action"
                  aria-label={`Express interest in ${item.title}`}
                  onClick={() => handleSelectRole(item.title)}
                >
                  →
                </button>
              </motion.article>
            ))}
            <p className="career-caption-note">
              Select an area to prepare an expression of interest.
            </p>
          </div>
        </div>
      </section>

      <AboutSectionReveal>
        <section className="career-feature">
          <div className="career-feature-copy">
            <div className="career-feature-copy-inner">
              <h2>
                Real work.
                <br />
                Real manufacturing.
              </h2>
              <p>
                Our specialised facilities bring together packaging production,
                precision engineering and manufacturing technology. Explore the
                environment and capabilities behind the work.
              </p>
              <Link className="career-feature-link" href="/infrastructure">
                <span className="career-feature-circle" aria-hidden="true">
                  →
                </span>
                <span>Discover Prem Industries</span>
              </Link>
            </div>
          </div>

          <div className="career-feature-strip" aria-hidden="true">
            <div className="career-feature-ribbon">
              <span className="career-feature-stars">★ ★ ★</span>
              <strong>4</strong>
              <span>MFG. UNITS</span>
            </div>
            <div className="career-feature-line" />
            <div className="career-feature-vertical">
              PREM INDUSTRIES INDIA LIMITED
            </div>
          </div>

          <figure className="career-feature-media">
            <Image
              src="/img/consistency-v2/research-07-specialist-operating-quality-testing-equipment.jpg"
              alt="Specialist operating quality testing equipment at Prem Industries"
              fill
              sizes="(max-width: 650px) 100vw, 48vw"
            />
          </figure>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="career-shell career-section" id="hiring">
          <div className="career-section-head">
            <h2>How to join our team.</h2>
            <p>
              A straightforward application process focused on the right fit for
              the role.
            </p>
          </div>
          <div className="career-process">
            {HIRING_STEPS.map((step, index) => (
              <motion.article
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.1,
                  ease: EASE_OUT,
                }}
              >
                <strong>{step.number}</strong>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </AboutSectionReveal>

      <AboutSectionReveal>
        <section className="career-pale" id="apply">
          <div className="career-shell career-section career-apply-layout">
            <div>
              <h2>Let’s start the conversation.</h2>
              <p>
                Interested in working with Prem Industries? Share your resume,
                the function you are interested in and relevant professional
                experience with the team.
              </p>
              <a
                className="career-email-link"
                href="mailto:info@premindustries.in"
              >
                info@premindustries.in
              </a>
              <p>
                For applications, use the email link or prepare a message using
                the fields here. Attach your CV in your email application before
                sending.
              </p>
              <p className="career-caption-note">
                No specific opening or employment offer is implied.
              </p>
            </div>

            <form
              className="career-application"
              id="career-form"
              onSubmit={handleSubmit}
            >
              <h3>Express your interest</h3>
              <div className="career-form-fields">
                <div>
                  <label htmlFor="career-name">Full name</label>
                  <input
                    id="career-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="career-email">Email address</label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>

              <label htmlFor="career-role">Career area</label>
              <select
                id="career-role"
                name="role"
                required
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="">Select an area</option>
                {ROLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <label htmlFor="career-experience">
                Relevant experience (optional)
              </label>
              <textarea
                id="career-experience"
                name="experience"
                placeholder="Briefly describe your experience or interests"
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
              />

              <button className="career-button" type="submit">
                Prepare application email <span aria-hidden="true">→</span>
              </button>

              <p className="career-form-note">
                Opens your email application. Attach your CV manually; this form
                does not upload, transmit or store your information.
              </p>
              <p
                className="career-apply-status"
                id="apply-status"
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            </form>
          </div>
        </section>
      </AboutSectionReveal>
    </main>
  );
}
