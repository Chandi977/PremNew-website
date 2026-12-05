import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";
import { ConsistencyAboutHero, ConsistencyArrow, ConsistencyFigure } from "@/components/prem-consistency/ConsistencyPrimitives";
import {
  ScrollParallaxFrame,
  ScrollReveal,
  ScrollScrubHeading,
} from "@/components/prem-consistency/ScrollDrivenMotion";
import "@/styles/prem-consistency-v2.css";
import "./research-development.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-rd-display", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-rd-sans", display: "swap" });
const root = "/img/consistency-v2";

const focusAreas = [
  ["Material expertise", "High-quality material selection, knowledge of raw materials and the technical aspects of packaging."],
  ["Packaging design", "Structural design, graphic solutions, product-specific shapes, finishes and printed packaging."],
  ["Production and automation", "Machinery and automation managed with a digital approach; in-house printing, extrusion lamination, slitting and converting."],
  ["Sustainable solutions", "The catalogue describes continued development of environmentally responsible packaging, recycled materials and renewable or recyclable resources."],
];
const applications = [
  { title: "Flexible packaging", description: "Tailor-made products for food, pharmacy, home, courier and personal care; in-house extrusion lamination, printing, slitting and converting.", href: "/products/flexible-laminates-pouches", src: `${root}/journey-05-flexible-packaging.jpg`, alt: "Flexible packaging" },
  { title: "Offset printing", description: "Folding cartons, multi-packs, paperboard and labels, with a focus on process improvement and print quality.", href: "/products/offset-printed-cartons-folding-cartons", src: `${root}/infrastructure-04-offset-printing-facility.jpg`, alt: "Offset printing" },
  { title: "Corrugation and rigid boxes", description: "Vertically integrated corrugated materials, structural packaging, rigid boxes and product-specific design.", href: "/products/corrugated-boxes", src: `${root}/journey-04-rigid-box-manufacturing.jpg`, alt: "Corrugation and rigid boxes" },
  { title: "Sheet metal components", description: "Metal prototypes, fabrication, raw-material expertise and tool-room support.", href: "/sheet-metal-components", src: `${root}/journey-06-sheet-metal-manufacturing-photograph.jpg`, alt: "Sheet metal components" },
];

export default function ResearchDevelopmentPage() {
  return <article className={`prem-consistency-page rd-page ${rubik.variable} ${openSans.variable}`}>
    <ConsistencyAboutHero
      className="rd-hero"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Research and Development", href: "/research-and-development" }]}
      title="Research and Development"
      lede="Innovating materials, designs and processes to create sustainable, efficient and high-performance manufacturing solutions."
      image={`${root}/journey-07-collaborative-design-team-from-prem-catalogue.jpg`}
      alt="Collaborative design team imagery from the company catalogue"
      primaryHref="#rd-overview"
      primaryLabel="ESTABLISHED IN 1966"
    />

    <ScrollReveal>
      <section id="rd-overview" className="pc-shell pc-section pc-split"><div className="pc-copy"><ScrollScrubHeading><h2>Better solutions begin with better ideas.</h2></ScrollScrubHeading><p>Our in-house research and development team brings together expertise from corrugated, flexible, printing and rigid box packaging. Working across disciplines helps improve existing packaging and develop new solutions.</p><p>The packaging catalogue describes a team that combines high-quality materials, packaging designs and technical expertise, managing machinery and automation with a digital approach. Experts from corrugated, flexible, e-commerce, printing and rigid boxes bring new ideas together to add value to existing and new packaging solutions.</p></div><ScrollParallaxFrame><ConsistencyFigure className="pc-cut" src={`${root}/journey-04-rigid-box-manufacturing.jpg`} alt="Packaging products from company catalogue" /></ScrollParallaxFrame></section>
    </ScrollReveal>

    <ScrollReveal>
      <section className="pc-pale"><div className="pc-shell pc-section"><ScrollScrubHeading><div className="pc-section-head"><h2>From concept to manufacturing</h2><p>Collaborative design, material expertise and production capabilities.</p></div></ScrollScrubHeading><div className="rd-focus"><article><ConsistencyFigure className="pc-cut" src={`${root}/journey-07-collaborative-design-team-from-prem-catalogue.jpg`} alt="Packaging design and engineering collaboration" caption="Company catalogue imagery." /><h3>Packaging innovation</h3><p>In-house teams develop new packaging and discover ways to improve existing packaging. The focus spans product protection, design, material selection and production performance.</p></article><article><ConsistencyFigure className="pc-cut" src={`${root}/research-04-tool-room-machining-equipment.jpg`} alt="Tool-room machining equipment" caption="Sheet metal division brochure imagery." /><h3>Tooling and engineering</h3><p>In-house tool-room support for preventive and immediate maintenance of moulds and tools. Precision manufacturing and the availability of technical expertise support practical solutions for customer requirements.</p></article></div></div></section>
    </ScrollReveal>

    <ScrollReveal>
      <section className="pc-shell pc-section"><ScrollScrubHeading><div className="pc-section-head"><h2>Research focus areas</h2><p>Connecting design expertise to manufacturing requirements.</p></div></ScrollScrubHeading><div className="pc-focus-layout"><ScrollParallaxFrame><ConsistencyFigure className="pc-cut" src={`${root}/research-05-prem-quality-testing-laboratory.jpg`} alt="Prem quality testing laboratory" caption="Quality-control laboratory from the packaging catalogue." /></ScrollParallaxFrame><div className="pc-value-list">{focusAreas.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    </ScrollReveal>

    <ScrollReveal>
      <section className="pc-shell pc-section pc-split pc-split-reverse"><div className="pc-copy"><ScrollScrubHeading><h2>Built around precision.</h2></ScrollScrubHeading><p>The sheet metal division has an in-house tool room with milling, drilling, welding, surface grinding and lathe capabilities to support mould and tool maintenance.</p><ul className="pc-spec-list"><li>Milling</li><li>Drilling</li><li>Welding (MIG, TIG, SPOT)</li><li>Surface grinder</li><li>Lathe machine</li></ul></div><ScrollParallaxFrame><ConsistencyFigure className="pc-cut" src={`${root}/research-06-in-house-tool-room-with-milling-and-other-equipment.jpg`} alt="In-house tool room with milling and other equipment" caption="Fully equipped tool room · Unit 4 brochure." /></ScrollParallaxFrame></section>
    </ScrollReveal>

    <ScrollReveal>
      <section className="pc-feature pc-dark"><ScrollParallaxFrame><ConsistencyFigure src={`${root}/research-07-specialist-operating-quality-testing-equipment.jpg`} alt="Specialist operating quality testing equipment" caption="Quality control · Packaging catalogue." /></ScrollParallaxFrame><div className="pc-feature-copy"><ScrollScrubHeading><h2>Quality supports innovation.</h2></ScrollScrubHeading><p>The company catalogue describes internal labs, quality testing equipment and specialist expertise for consistent packaging and industrial manufacturing solutions.</p><p>The internal setup supports consistent delivery of a range of packaging solutions. The catalogue describes equipment that complies with international standards and experts operating quality testing machinery.</p><Link className="pc-light-button" href="/quality">Explore quality capabilities <ConsistencyArrow diagonal /></Link></div></section>
    </ScrollReveal>

    <section className="pc-shell pc-section"><ScrollScrubHeading><div className="pc-section-head"><h2>Inside research and quality operations</h2><p>Examples of the company’s laboratory, testing and inspection environment.</p></div></ScrollScrubHeading><ScrollReveal><div className="rd-gallery"><ConsistencyFigure src={`${root}/research-05-prem-quality-testing-laboratory.jpg`} alt="Quality control laboratory" caption="Laboratory equipment and specialist workspaces." /><ConsistencyFigure src={`${root}/research-09-laboratory-operator-with-sample-materials.jpg`} alt="Laboratory operator with sample materials" caption="Materials and sample handling." /><ConsistencyFigure src={`${root}/research-10-quality-specialists-inspecting-packaging.jpg`} alt="Quality specialists inspecting packaging" caption="Packaging inspection and testing." /></div></ScrollReveal></section>

    <section className="pc-pale"><div className="pc-shell pc-section"><ScrollScrubHeading><h2>Ideas that support real manufacturing.</h2><p>Research, design and production capabilities work together to develop solutions for customer requirements.</p></ScrollScrubHeading><div className="rd-application-list">{applications.map((item, idx) => <ScrollReveal key={item.title} delay={idx * 0.05}><article><ConsistencyFigure src={item.src} alt={item.alt} /><div><h3>{item.title}</h3><p>{item.description}</p><Link className="pc-text-link" href={item.href}>Explore capability <ConsistencyArrow diagonal /></Link></div></article></ScrollReveal>)}</div></div></section>

    <ScrollReveal><section className="pc-shell pc-section pc-conclusion"><ScrollScrubHeading><h2>Innovation in action.</h2></ScrollScrubHeading><div><p>Established in 1966, Prem Industries India Limited is a diversified manufacturing group delivering innovative packaging, injection moulding, sheet metal and engineering solutions across industries.</p><Link className="pc-button" href="/infrastructure">Explore manufacturing infrastructure <ConsistencyArrow /></Link>{" "}<Link className="pc-text-link" href="/about/our-journey">Explore our journey <ConsistencyArrow /></Link></div></section></ScrollReveal>
  </article>;
}
