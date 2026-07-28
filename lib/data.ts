// ---------------------------------------------------------------------------
// Site content. Edit everything here — the UI is fully data-driven.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Nikolai McFall",
  first: "Nikolai",
  initial: "N.",
  location: "United States",
  tagline:
    "Data & software engineer building cloud-native data infrastructure, ETL/ELT pipelines, and analytics & business intelligence.",
  email: "nikolai.mcfall@gmail.com",
  github: "https://github.com/nik12mcf",
  socials: [
    { label: "GitHub", href: "https://github.com/nik12mcf" },
    { label: "Jefferson St", href: "https://www.jeffersonst.io/" },
    { label: "Email", href: "mailto:nikolai.mcfall@gmail.com" },
  ],
  sourceUrl: "https://github.com/nik12mcf/personal-website",
} as const;

export type ExperienceItem = {
  company: string;
  title: string;
  dates: string;
  location?: string;
  summary?: string;
  href?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Balcony Technology Group",
    title: "Software Engineer",
    dates: "Feb 2025 — Present",
    summary:
      "Data infrastructure for real-estate tokenization and blockchain-based asset management. Built CI/CD across AWS & GCP (−80% PR cycle time), Airflow orchestration on Astronomer (−95% runtime), and a BigQuery + DBT transformation framework.",
  },
  {
    company: "Cherre",
    title: "Data Engineer",
    dates: "Aug 2022 — Feb 2025",
    summary:
      "Kubernetes-native, config-driven connectors with DBT & Dockerized Python ETL. Delivered Looker dashboards powering $15B in real-estate AUM analytics and led observability across 180+ pipelines (Karate, Databand, DataDog).",
  },
  {
    company: "Mashey",
    title: "Data Engineer",
    dates: "Dec 2021 — Aug 2022",
    summary:
      "Orchestrated ETL integrating 100+ external sources into data lakes and warehouses using Python, Singer-Meltano, Poetry, and Docker. Applied scikit-learn/TensorFlow and conversational AI to property search and price prediction.",
  },
  {
    company: "Quantitative Investment Society LLC",
    title: "Founder & President",
    dates: "May 2021 — Present",
    location: "Ann Arbor, MI",
    summary:
      "Founded the first quantitative-finance society at the University of Michigan; grew it into an LLC managing $200K in investor capital. Led teams in backtesting, data processing, and algorithmic strategy implementation.",
  },
  {
    company: "Jefferson Street Capital Advisors",
    title: "Founder & Data Engineer",
    dates: "Apr 2021 — Present",
    href: "https://www.jeffersonst.io/",
    summary:
      "Deployed Airflow on GKE (Kubernetes + Helm) orchestrating 100+ pipeline workflows; cut GCP costs 60% across GKE, Compute Engine, Cloud SQL, and Cloud Run. Built a rotating-proxy web-scraping framework in Python.",
  },
  {
    company: "BIRDS Lab — University of Michigan Biorobotics",
    title: "Python Developer",
    dates: "Jul 2019 — Feb 2020",
    location: "Ann Arbor, MI",
    summary:
      "Migrated legacy robotics code from Python 2 to 3 with backward compatibility, and built QA systems and automated testing for ETL and dynamic data-stream handling in robotic control systems.",
  },
  {
    company: "United States Navy",
    title: "Petty Officer 3rd Class — Heavy Equipment Operator",
    dates: "Jun 2018 — Apr 2021",
    summary:
      "Operated heavy equipment — bulldozers, pile-drivers, and graders — for roadway, pier, airport, and forward-operating-base construction.",
  },
];

export const skills = [
  "Python",
  "SQL",
  "Airflow",
  "DBT",
  "BigQuery",
  "Snowflake",
  "Kubernetes",
  "Docker",
  "AWS",
  "GCP",
  "Airbyte",
  "Looker",
  "scikit-learn",
  "TensorFlow",
  "CI/CD",
];

export type EducationItem = {
  school: string;
  degree: string;
  dates: string;
  location?: string;
};

export const education: EducationItem[] = [
  {
    school: "University of Michigan",
    degree: "B.S. in Computer Science",
    dates: "2016 — 2020",
    location: "Ann Arbor, MI",
  },
  {
    school: "University of Michigan",
    degree: "B.S. in Economics",
    dates: "2016 — 2020",
    location: "Ann Arbor, MI",
  },
  {
    school: "Google",
    degree: "Google Cloud Certified — Associate Cloud Engineer",
    dates: "2022",
  },
];

export type Project = {
  name: string;
  emoji?: string;
  description: string;
  stack: string[];
  href?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    name: "Rotating-Proxy Web Scraper",
    emoji: "🕸️",
    description:
      "A Python package enabling VPN-backed web scraping to bypass IP blocks — rotational proxies, multithreading, and pluggable web-drivers for resilient, versatile data collection.",
    stack: ["Python", "Selenium", "Proxies", "Docker"],
    href: "https://github.com/nik12mcf",
  },
  {
    name: "Real-Estate Price ML & Conversational Search",
    emoji: "🏠",
    description:
      "Predictive models estimating property prices from location, size, and amenities, plus a conversational-AI layer improving property search, inquiries, and recommendations.",
    stack: ["Python", "scikit-learn", "TensorFlow"],
    href: "https://github.com/nik12mcf",
  },
  {
    name: "Quant Backtesting & Strategy Engine",
    emoji: "📈",
    description:
      "Cloud-native data pipelines for equities, ETFs, and bonds feeding backtesting and algorithmic strategy implementation — the foundation of a society that grew into a $200K LLC.",
    stack: ["Python", "Pandas", "GCP", "AWS"],
    href: "https://github.com/nik12mcf",
  },
  {
    name: "Real-Estate Analytics at Scale",
    emoji: "📊",
    description:
      "Looker dashboards and DBT models powering $15B in real-estate AUM analytics, with data observability across 180+ pipelines.",
    stack: ["DBT", "BigQuery", "Looker", "Kubernetes"],
    href: "https://github.com/nik12mcf",
  },
];

export const sections = [
  { num: "01", id: "experience", title: "Experience" },
  { num: "02", id: "education", title: "Education & Certifications" },
  { num: "03", id: "projects", title: "Projects" },
  { num: "04", id: "connect", title: "Let's Connect" },
] as const;

export const connect = {
  heading: "Let's build something.",
  body: "I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. Feel free to reach out!",
} as const;
