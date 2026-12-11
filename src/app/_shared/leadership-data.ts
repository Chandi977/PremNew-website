export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  groupLabel: string;
  experienceBadge: string;
  experience: string;
  biography: string[];
  focusAreas: string[];
  education: string[];
  image: string;
  portraitImage: string;
  subjectSide: "left" | "right";
}

export const LEADERS: LeaderProfile[] = [
  {
    id: "vishal-goel",
    name: "Vishal Goel",
    role: "Managing Director",
    groupLabel: "Board of Directors",
    experienceBadge: "24 years of experience",
    experience:
      "A strategic leader with 24 years of experience in supply chain management, business transformation, and enterprise value creation, driving sustainable growth, operational efficiency, and financial performance. Achieving $50M+ in export market value, while driving sustainable growth and global business expansion.",
    biography: [
      "Vishal Goel serves as Managing Director of Prem Industries India Limited, bringing 24 years of strategic leadership across supply chain management, business transformation, and enterprise value creation. Under his stewardship, the company has strengthened its multi-division manufacturing footprint across packaging, injection moulding, sheet metal, and steel processing.",
      "Throughout his career, he has focused on aligning operational efficiency with disciplined financial performance—scaling manufacturing infrastructure while maintaining rigorous delivery and quality standards for leading Indian and multinational enterprise clients. His strategic direction has been instrumental in achieving over $50M in export market value and expanding Prem Industries' global commercial reach.",
      "Combining engineering fundamentals with financial acumen, Vishal holds a B.Tech in Mechanical Engineering (M.E) and an MBA in Finance. He continues to guide the company's long-term capital investments, sustainability initiatives, and international growth roadmap.",
    ],
    focusAreas: [
      "Enterprise strategy, governance, and long-term capital allocation",
      "End-to-end supply chain architecture and operational efficiency",
      "Global market expansion and $50M+ export business development",
      "Business transformation and sustainable enterprise value creation",
    ],
    education: [
      "B.Tech in Mechanical Engineering (M.E)",
      "MBA (Finance)",
    ],
    image: "/leadership/S_01.png",
    portraitImage: "/leadership/img/S_01.png",
    subjectSide: "left",
  },
  {
    id: "alok-goel",
    name: "Alok Goel",
    role: "Director (Sales) & CEO",
    groupLabel: "Board of Directors",
    experienceBadge: "20 years of industry experience",
    experience:
      "20 years of industry experience, combining technical expertise with strategic sales, business development, marketing and operational leadership. Drove $100M+ in business value through high-impact e-commerce and retail projects across leading global marketplaces, including Amazon & Flipkart (Walmart Group company).",
    biography: [
      "Alok Goel is Director (Sales) & CEO at Prem Industries India Limited, with 20 years of industry experience uniting technical grounding with strategic sales, business development, marketing, and operational leadership. He leads commercial strategy and key enterprise partnerships across the company's packaging and industrial manufacturing verticals.",
      "A pioneer in scaling high-velocity e-commerce and retail packaging programs in India, Alok has driven over $100M in business value through flagship engagements with leading global marketplaces and retail ecosystems—including Amazon and Flipkart (Walmart Group company). His focus on customer-centric innovation and dependable fulfilment has helped establish Prem Industries as a preferred B2B supply partner.",
      "Alok holds a B.Tech in Computer Science (C.S), a PGDBM in Finance and Marketing from IMT Ghaziabad, and a Global MBA (GMBA) from Fairleigh Dickinson University (FDU), USA. He oversees commercial expansion, brand positioning, and enterprise client relationships.",
    ],
    focusAreas: [
      "Commercial strategy, enterprise sales, and key account leadership",
      "E-commerce and national retail packaging programs ($100M+ value delivered)",
      "Strategic partnerships with global marketplaces including Amazon and Flipkart",
      "Market development, product positioning, and revenue growth",
    ],
    education: [
      "B.Tech in Computer Science (C.S)",
      "PGDBM in Finance / Marketing (IMT GZB)",
      "GMBA - FDU, USA",
    ],
    image: "/leadership/S_02.png",
    portraitImage: "/leadership/img/S_02.png",
    subjectSide: "right",
  },
  {
    id: "atul-nayar",
    name: "Atul Nayar",
    role: "VP - Production",
    groupLabel: "Executive Leadership",
    experienceBadge: "28 years of experience",
    experience:
      "28 years of experience in injection moulding, sheet metal, and manufacturing operations, specializing in lean manufacturing, production planning, quality management, new plant setup, and team leadership, achieving 25% supply chain cost reduction across plastics, automotive, and electrical industries.",
    biography: [
      "Atul Nayar leads manufacturing operations as Vice President – Production at Prem Industries India Limited. With 28 years of hands-on leadership across injection moulding, precision sheet metal, and integrated plant operations, he oversees production execution, shop-floor reliability, and multi-unit operational scaling.",
      "Over nearly three decades spanning the plastics, automotive, and electrical industries, Atul has built deep expertise in lean manufacturing, production planning, quality management, and greenfield plant setup. His disciplined approach to process engineering and resource optimization has delivered a 25% reduction in supply chain costs while strengthening on-time delivery performance.",
      "Atul combines operational management credentials with specialized polymer engineering training, holding an MBA in Operations, a Post Graduate Diploma in Plastics Technology from CIPET, and a B.Sc. (PCM).",
    ],
    focusAreas: [
      "Injection moulding and precision sheet metal production management",
      "Lean manufacturing, production planning, and shop-floor efficiency",
      "New plant commissioning, capacity expansion, and team leadership",
      "Supply chain cost optimization across plastics, automotive, and electrical sectors",
    ],
    education: [
      "MBA (Operations)",
      "PG Dip. in Plastics Technology (CIPET)",
      "B.Sc. (PCM)",
    ],
    image: "/leadership/S_03.png",
    portraitImage: "/leadership/img/S_03.png",
    subjectSide: "left",
  },
  {
    id: "harendra-pratap-singh",
    name: "Harendra Pratap Singh",
    role: "VP - Technical & Projects",
    groupLabel: "Executive Leadership",
    experienceBadge: "32 years of expertise",
    experience:
      "32 years of expertise in the flexible packaging industry, specializing in pouching technology, pouch manufacturing and production. Had the privilege of managing diverse, global engineering teams of 56 engineers across 14 countries, developing skills in scaling teams, overseeing complex projects, and managing smooth stakeholder communication.",
    biography: [
      "Harendra Pratap Singh serves as Vice President – Technical & Projects at Prem Industries India Limited, bringing 32 years of specialized expertise in the flexible packaging industry. He leads technical engineering, capital projects, and advanced pouching technology initiatives across the company's flexible packaging operations.",
      "Throughout his international career, Harendra has managed diverse global engineering teams comprising 56 engineers across 14 countries—overseeing complex equipment installations, greenfield technical projects, and high-speed pouch manufacturing lines. His leadership bridges deep process engineering with clear cross-functional stakeholder alignment.",
      "Holding an M.Tech in Electrical and Electronics Engineering (EEE), Harendra drives technical capability building, machinery modernization, and execution discipline across Prem Industries' flexible packaging projects.",
    ],
    focusAreas: [
      "Flexible packaging engineering and advanced pouching technology",
      "Complex capital project execution and line commissioning",
      "Global engineering team leadership and capability scaling",
      "Production technology modernization and stakeholder coordination",
    ],
    education: ["M.Tech in Electrical and Electronics Engineering (EEE)"],
    image: "/leadership/S_04.png",
    portraitImage: "/leadership/img/S_04.png",
    subjectSide: "right",
  },
  {
    id: "shri-prakash-singh",
    name: "Shri Prakash Singh",
    role: "GM - Production & Maintenance",
    groupLabel: "Senior Management",
    experienceBadge: "34 years of experience",
    experience:
      "A seasoned professional with 34 years of experience in flexible packaging, specializing in bag and pouch manufacturing, process optimization, quality control, and plant management.",
    biography: [
      "Shri Prakash Singh is General Manager – Production & Maintenance at Prem Industries India Limited, bringing 34 years of seasoned shop-floor and plant management experience in the flexible packaging sector. He oversees daily production reliability, preventive maintenance, and operational uptime across flexible packaging lines.",
      "His career spans deep technical command over bag and pouch manufacturing, continuous process optimization, and in-line quality control. By pairing disciplined maintenance practices with tight production monitoring, he ensures high-volume customer schedules are met with consistent output quality and minimal downtime.",
      "Shri Prakash holds a Diploma in Mechanical Engineering and a B.Sc. (PCM), grounding his plant leadership in strong mechanical engineering fundamentals.",
    ],
    focusAreas: [
      "Flexible packaging plant management and shift operations",
      "Bag and pouch manufacturing line execution",
      "Preventive maintenance and equipment uptime reliability",
      "Process optimization and in-process quality control",
    ],
    education: [
      "Diploma in Mechanical Engineering",
      "B.Sc. (PCM)",
    ],
    image: "/leadership/S_05.png",
    portraitImage: "/leadership/img/S_05.png",
    subjectSide: "left",
  },
  {
    id: "kapil-kushwaha",
    name: "Kapil Kushwaha",
    role: "GM - R&D",
    groupLabel: "Senior Management",
    experienceBadge: "16+ years of experience",
    experience:
      "Packaging R&D professional with a background of 16+ years in packaging development and quality management. Develops packaging that balances functionality, design, and quality while reducing environmental impact.",
    biography: [
      "Kapil Kushwaha serves as General Manager – Research & Development at Prem Industries India Limited, bringing over 16 years of dedicated experience in packaging development, material innovation, and quality management.",
      "He leads the design and validation of next-generation packaging structures that balance protective functionality, structural aesthetics, and manufacturing efficiency—with a strong focus on reducing environmental impact through material optimization and sustainable packaging alternatives.",
      "Holding an MBA in Finance, Kapil aligns technical R&D initiatives with commercial viability, helping enterprise clients transition toward high-performing, responsible packaging solutions.",
    ],
    focusAreas: [
      "Packaging structural design, prototyping, and material R&D",
      "Sustainable packaging engineering and environmental impact reduction",
      "Functional performance validation and quality management",
      "Commercial feasibility and cost-effective product innovation",
    ],
    education: ["MBA (Finance)"],
    image: "/leadership/S_06.png",
    portraitImage: "/leadership/img/S_06.png",
    subjectSide: "right",
  },
  {
    id: "vishesh-bansal",
    name: "Vishesh Bansal",
    role: "Asst. Director QC/QA",
    groupLabel: "Senior Management",
    experienceBadge: "15+ years of experience",
    experience:
      "15+ years of Paper packaging operations, Quality, Management Systems, Business Excellence, TPM, Product Development, Value Engineering, Lean Manufacturing, Analytics and Change Management.",
    biography: [
      "Vishesh Bansal serves as Assistant Director – QC/QA at Prem Industries India Limited, with over 15 years of comprehensive experience across paper packaging operations, quality assurance, management systems, and business excellence.",
      "His mandate spans Total Productive Maintenance (TPM), value engineering, product development, lean manufacturing, and data-driven operational analytics. Through structured change management and rigorous quality frameworks, he continuously elevates process consistency and customer satisfaction across paper and corrugated packaging lines.",
      "Vishesh holds a PGDM in General Management (GM) and is a Certified Lean Six Sigma Green Belt, combining systematic analytical rigor with practical manufacturing leadership.",
    ],
    focusAreas: [
      "Paper packaging operations and quality management systems",
      "Business excellence, Total Productive Maintenance (TPM), and lean execution",
      "Value engineering, product development, and operational analytics",
      "Continuous improvement and organizational change management",
    ],
    education: [
      "PGDM in General Management (GM)",
      "Certified Lean Six Sigma Green Belt",
    ],
    image: "/leadership/S_07.png",
    portraitImage: "/leadership/img/S_07.png",
    subjectSide: "left",
  },
  {
    id: "anil-kumar-singh",
    name: "Anil Kumar Singh",
    role: "GM - Quality Assurance",
    groupLabel: "Senior Management",
    experienceBadge: "30 years of experience",
    experience:
      "30 years of experience in the printing and packaging industry. Taking care of all certifications and customer audits along with lab testing. Lean Six Sigma Black Belt trained from ASQ. ISO 9001 & BRC systems implementation with AA grade. Significant exposure of implementing lean & kaizen projects.",
    biography: [
      "Anil Kumar Singh leads enterprise quality governance as General Manager – Quality Assurance at Prem Industries India Limited, drawing on 30 years of experience in the printing and packaging industry. He oversees quality assurance systems, laboratory testing protocols, regulatory certifications, and enterprise customer audits.",
      "Trained as a Lean Six Sigma Black Belt from ASQ, Anil has successfully led ISO 9001 and BRC management system implementations achieving AA grade certification. He brings extensive hands-on experience driving lean manufacturing and kaizen improvement projects that strengthen zero-defect discipline across production units.",
      "Anil holds a PGDM in Customer Relationship Management (CRM), reinforcing his commitment to aligning internal quality standards directly with client audit expectations and long-term brand trust.",
    ],
    focusAreas: [
      "ISO 9001 and BRC (AA Grade) quality management systems",
      "Enterprise customer audits, certifications, and laboratory testing",
      "ASQ-trained Lean Six Sigma Black Belt quality methodologies",
      "Shop-floor lean and kaizen continuous improvement initiatives",
    ],
    education: ["PGDM in Customer Relationship Management (CRM)"],
    image: "/leadership/S_08.png",
    portraitImage: "/leadership/img/S_08.png",
    subjectSide: "right",
  },
];

export function getLeaderBySlug(slug: string): LeaderProfile | undefined {
  return LEADERS.find((leader) => leader.id === slug);
}

export function getAdjacentLeaders(slug: string): {
  prev: LeaderProfile;
  next: LeaderProfile;
} {
  const index = LEADERS.findIndex((leader) => leader.id === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = LEADERS[(safeIndex - 1 + LEADERS.length) % LEADERS.length];
  const next = LEADERS[(safeIndex + 1) % LEADERS.length];
  return { prev, next };
}
