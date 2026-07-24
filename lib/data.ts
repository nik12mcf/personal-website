// ---------------------------------------------------------------------------
// Site content. Edit everything here — the UI is fully data-driven.
// Replace the placeholder values with your real details.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Nikolai",
  initial: "N.",
  location: "San Francisco",
  tagline:
    "Engineer and builder. I like turning messy problems into clean, fast software.",
  email: "nikolai.mcfall@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/nik12mcf" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Email", href: "mailto:nikolai.mcfall@gmail.com" },
  ],
  // Link to this site's own source, shown in the header.
  sourceUrl: "https://github.com/nik12mcf/personal-website",
} as const;

export type ExperienceItem = {
  company: string;
  title: string;
  dates: string;
  location: string;
  href?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Company One",
    title: "Senior Software Engineer",
    dates: "Jan 2024 — Present",
    location: "San Francisco, CA",
    href: "#",
  },
  {
    company: "Company Two",
    title: "Software Engineer",
    dates: "Jun 2021 — Dec 2023",
    location: "New York City, NY",
    href: "#",
  },
  {
    company: "Company Three",
    title: "Software Engineer",
    dates: "Aug 2019 — May 2021",
    location: "Remote",
    href: "#",
  },
  {
    company: "Company Four",
    title: "Engineering Intern",
    dates: "May 2018 — Aug 2018",
    location: "Remote",
  },
];

export type EducationItem = {
  school: string;
  degree: string;
  dates: string;
  location: string;
};

export const education: EducationItem[] = [
  {
    school: "University Name",
    degree: "M.S. in Computer Science",
    dates: "May 2019",
    location: "Somewhere, USA",
  },
  {
    school: "University Name",
    degree: "B.S. in Computer Science",
    dates: "May 2017",
    location: "Somewhere, USA",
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
    name: "Project One",
    emoji: "🛰️",
    description:
      "A short, punchy description of what this project does and why it is interesting.",
    stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    href: "#",
  },
  {
    name: "Project Two",
    emoji: "⚡",
    description:
      "Another project. Describe the problem it solves in one or two clean sentences.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    href: "#",
  },
  {
    name: "Project Three",
    emoji: "📊",
    description:
      "A tool or app you built. Keep the copy tight and let the tech stack speak.",
    stack: ["Python", "FastAPI", "React", "Docker"],
    href: "#",
  },
  {
    name: "Project Four",
    emoji: "🔬",
    description:
      "Something you are still building. Teasers are great for showing momentum.",
    stack: ["PyTorch", "OpenCV", "FastAPI", "Next.js"],
    comingSoon: true,
  },
];

export const sections = [
  { num: "01", id: "experience", title: "Experience" },
  { num: "02", id: "education", title: "Education" },
  { num: "03", id: "projects", title: "Projects" },
  { num: "04", id: "connect", title: "Let's Connect" },
] as const;

export const connect = {
  heading: "Let's build something.",
  body: "I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.",
} as const;
