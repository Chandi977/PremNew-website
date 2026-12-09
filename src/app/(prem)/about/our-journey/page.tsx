import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Factory, Layers, Users } from "lucide-react";
import { Open_Sans, Rubik } from "next/font/google";

import SeoPageScripts from "@/components/common/SeoPageScripts";
import { buildPageMetadata } from "@/app/_shared/seo";

import "./our-journey.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-sans",
  display: "swap",
});

const route = "/about/our-journey" as const;

export const metadata = buildPageMetadata({
  route,
  title: "Our Journey | Prem Industries India Limited",
  description:
    "A story of continuous growth, focused innovation, and steady expansion since 1977 — building a stronger, more diversified Prem Industries for tomorrow.",
  image: "/our-journey-ui-images/01-hero-full-resolution-reference.webp",
  imageAlt: "Prem Industries Our Journey roadmap banner",
});

const KEY_MILESTONES = [
  {
    year: "1977",
    title: "Founded",
    description:
      "Prem Industries was established with a vision to create lasting industrial value.",
  },
  {
    year: "1985",
    title: "Packaging Expansion",
    description:
      "Expanded into packaging, strengthening our manufacturing capabilities and market reach.",
  },
  {
    year: "2002",
    title: "Diversification",
    description:
      "Broadened our portfolio across multiple industrial applications, building a more resilient business.",
  },
  {
    year: "2018",
    title: "Advanced Manufacturing",
    description:
      "Invested in modern, high-efficiency manufacturing with enhanced quality and scale.",
  },
  {
    year: "2024",
    title: "Multi-Unit Growth",
    description:
      "Expanded to multiple manufacturing units, strengthening capacity, reach, and customer value.",
  },
];

const JOURNEY_STATS = [
  { value: "50+", label: "Years of Excellence", Icon: CalendarDays },
  { value: "4", label: "Manufacturing Units", Icon: Factory },
  { value: "35+", label: "Product Offerings", Icon: Layers },
  { value: "500+", label: "Clients' Trust", Icon: Users },
];

export default function OurJourneyPage() {
  return (
    <>
      <SeoPageScripts
        route={route}
        title="Our Journey | Prem Industries India Limited"
        description="A story of continuous growth, focused innovation, and steady expansion since 1977 — building a stronger, more diversified Prem Industries for tomorrow."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Journey", href: route },
        ]}
        image="/our-journey-ui-images/01-hero-full-resolution-reference.webp"
      />

      <article
        className={`our-journey-page ${rubik.variable} ${openSans.variable}`}
      >
        <section className="oj-hero">
          <div className="oj-hero-bg">
            <Image
              src="/our-journey-ui-images/01-hero-full-resolution-reference.webp"
              alt="Our Journey roadmap at Prem Industries"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="oj-hero-scrim" aria-hidden="true" />
          <div className="oj-hero-slash" aria-hidden="true" />

          <div className="oj-shell">
            <nav className="oj-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">&gt;</span>
              <Link href="/about">About Us</Link>
              <span aria-hidden="true">&gt;</span>
              <span aria-current="page">Our Journey</span>
            </nav>

            <div className="oj-hero-copy">
              <span className="oj-red-bar" aria-hidden="true" />
              <h1>Our Journey</h1>
              <p>
                A story of continuous growth, focused innovation, and steady
                expansion since 1977 — building a stronger, more diversified Prem
                Industries for tomorrow.
              </p>
            </div>
          </div>
        </section>

        <section
          className="oj-milestones-sec"
          aria-labelledby="milestones-heading"
        >
          <svg
            className="oj-milestones-bg"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 220 V140 H60 V110 H110 V155 H170 V90 H210 V145 H270 V120 H340 V160 H420 V85 H470 V140 H540 V115 H610 V155 H690 V95 H740 V145 H820 V70 H880 V135 H960 V105 H1030 V150 H1110 V80 H1175 V130 H1250 V95 H1320 V145 H1380 V110 H1440 V220 Z"
              fill="#e8eef7"
            />
          </svg>

          <div className="oj-shell">
            <div className="oj-milestones-head">
              <h2 id="milestones-heading">Key Milestones in Our Journey</h2>
              <p>
                From our founding to multi-unit growth, each milestone reflects
                our commitment to scale, capability, and long-term value
                creation.
              </p>
            </div>

            <div className="oj-road-stage">
              <div className="oj-milestones-grid">
                {KEY_MILESTONES.map((item) => (
                  <article className="oj-milestone-card" key={item.year}>
                    <span className="oj-milestone-year">{item.year}</span>
                    <h3 className="oj-milestone-title">{item.title}</h3>
                    <p className="oj-milestone-desc">{item.description}</p>
                    <span className="oj-milestone-dot" aria-hidden="true" />
                  </article>
                ))}
              </div>

              <svg
                className="oj-road-svg"
                viewBox="0 0 1200 235"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ojRoadGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#69758c" stopOpacity="0.32" />
                    <stop offset="55%" stopColor="#3f506e" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#26395c" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 212 Q 600 190, 1150 74"
                  fill="none"
                  stroke="url(#ojRoadGrad)"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 20 212 Q 600 190, 1150 74"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeDasharray="12 10"
                  strokeOpacity="0.88"
                />
                <polygon
                  points="1142,60 1188,68 1150,94"
                  fill="#eb4335"
                  opacity="0.95"
                />
                {[
                  { x: 120, y: 205, top: 88 },
                  { x: 360, y: 191, top: 72 },
                  { x: 600, y: 167, top: 48 },
                  { x: 840, y: 131, top: 18 },
                  { x: 1080, y: 89, top: 0 },
                ].map((pt) => (
                  <g key={pt.x}>
                    <line
                      x1={pt.x}
                      y1={pt.top}
                      x2={pt.x}
                      y2={pt.y}
                      stroke="#b82328"
                      strokeOpacity="0.6"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="7.5"
                      fill="#b82328"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </section>

        <section className="oj-split-sec" aria-labelledby="legacy-heading">
          <div className="oj-shell">
            <div className="oj-split-grid">
              <div className="oj-split-media oj-split-media--left-accent">
                <Image
                  src="/our-journey-ui-images/02-legacy-of-trust.webp"
                  alt="Vintage Prem Industries manufacturing workshop"
                  fill
                  sizes="(max-width: 960px) 100vw, 50vw"
                />
              </div>
              <div className="oj-split-copy">
                <span className="oj-red-bar" aria-hidden="true" />
                <h2 id="legacy-heading">A Legacy of Trust</h2>
                <p>
                  Since 1977, Prem Industries has been built on strong values —
                  quality, reliability, and long-term partnerships. What began
                  as a focused industrial venture has grown into a diversified
                  and trusted manufacturing group, serving clients across
                  industries.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="oj-split-sec oj-split-sec--alt"
          aria-labelledby="innovation-heading"
        >
          <div className="oj-shell">
            <div className="oj-split-grid oj-split-grid--reverse">
              <div className="oj-split-copy">
                <span className="oj-red-bar" aria-hidden="true" />
                <h2 id="innovation-heading">A Culture of Innovation</h2>
                <p>
                  We continually invest in better processes, advanced
                  technology, and product development to stay ahead of evolving
                  industry needs. Our focus on innovation helps us deliver
                  higher efficiency, consistent quality, and long-term value to
                  our customers.
                </p>
              </div>
              <div className="oj-split-media oj-split-media--right-accent">
                <Image
                  src="/our-journey-ui-images/03-culture-of-innovation.webp"
                  alt="Prem Industries engineer operating automated production machinery"
                  fill
                  sizes="(max-width: 960px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="oj-stats-sec" aria-label="Prem Industries by numbers">
          <div className="oj-shell">
            <div className="oj-stats-grid">
              {JOURNEY_STATS.map(({ value, label, Icon }) => (
                <div className="oj-stat-item" key={label}>
                  <Icon
                    className="oj-stat-icon"
                    size={30}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="oj-stat-value">{value}</span>
                    <span className="oj-stat-label">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="oj-road-ahead"
          aria-labelledby="road-ahead-heading"
        >
          <div className="oj-road-ahead-bg">
            <Image
              src="/our-journey-ui-images/04-road-ahead-full-resolution-reference.webp"
              alt="Looking ahead toward future industrial growth"
              fill
              sizes="100vw"
            />
          </div>
          <div className="oj-road-ahead-scrim" aria-hidden="true" />
          <div className="oj-hero-slash" aria-hidden="true" />

          <div className="oj-shell">
            <div className="oj-road-ahead-copy">
              <span className="oj-red-bar" aria-hidden="true" />
              <h2 id="road-ahead-heading">The Road Ahead</h2>
              <p>
                We envision a stronger, more integrated Prem Industries —
                expanding our capabilities, entering new markets, and creating
                greater value for our customers, partners, and stakeholders in
                the years to come.
              </p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
