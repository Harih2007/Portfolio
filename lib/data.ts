// ─────────────────────────────────────────────────────────────
// ALL site content lives here. Edit facts without touching components.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Hariharan G V",
  shortName: "HARI",
  role: "CYBERSECURITY ENGINEER & BUILDER — SRMIST '28",
  status: "AVAILABLE FOR INTERNSHIPS — CHENNAI, INDIA",
  email: "hariharan070620@gmail.com",
  coordinates: "13.0827° N, 80.2707° E",
  established: "EST. 2024",
  location: "Chennai, India",
  resumePath: "/resume.pdf",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hariharan-gv.vercel.app").replace(/\/+$/, ""),
  description:
    "Hariharan G V — cybersecurity student at SRMIST Ramapuram who builds like a product engineer. AI products, computer vision, secure systems.",
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/Harih2007" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hariharan-g-v" },
  { label: "dev.to", href: "https://dev.to/harih2007" },
] as const;

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const terminalLines = [
  { prompt: "$ whoami", output: "> cybersecurity student. builder. hackathon winner." },
  { prompt: "$ cat focus.txt", output: "> AI products · computer vision · secure systems" },
] as const;

export interface Stat {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  /** Anchor on the page, or a full URL with external: true */
  href: string;
  external?: boolean;
}

export const stats: Stat[] = [
  { value: 9.48, decimals: 2, label: "CGPA", href: "#about" },
  { value: 5, suffix: "+", label: "Certificates", href: "#certifications" },
  { value: 20, suffix: "+", label: "GitHub repos", href: "https://github.com/Harih2007", external: true },
  { value: 6, label: "Hackathons", href: "#hackathons" },
  { value: 1, label: "Track prize", href: "#hackathons" },
];

export const marqueeItems = [
  "CYBERSECURITY",
  "AI PRODUCTS",
  "COMPUTER VISION",
  "WEB3",
  "FULL-STACK",
] as const;

export const about = {
  statement:
    "I study how systems break — then I build ones that don't. From assistive AI to invasion-species early warning, I ship products that solve real problems, fast.",
  bio: "I'm a third-year Computer Science (Cybersecurity) student at SRMIST Ramapuram, Chennai. I build full-stack products end-to-end — AI tools, computer-vision systems, collaborative web apps — and I care as much about how they fail as how they work.",
  facts: [
    { label: "EDUCATION", value: "SRMIST Ramapuram '28" },
    { label: "CGPA", value: "9.48" },
    { label: "LEADERSHIP", value: "VP, Algorand Blockchain Club" },
    { label: "COMMUNITY", value: "Operations Associate, HighOnAI" },
    { label: "BASE", value: "Chennai, India" },
    { label: "OFF-SCREEN", value: "Chess, badminton, open source" },
  ],
} as const;

export interface ExperienceEntry {
  role: string;
  company: string;
  dates: string;
  description: string;
  skills: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Operations Associate",
    company: "HighOnAI",
    dates: "Nov 2026 – Present",
    description:
      "Running community operations for an AI builder community — outreach systems, member directory growth, and event operations.",
    skills: ["Community Ops", "Outreach", "Event Operations"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Synvexis",
    dates: "Jun 2026 – Present · Helem, Assam · Hybrid",
    description:
      "Built responsive front-end pages with HTML, CSS and Node.js. Tested internal applications end-to-end, documenting 80+ bugs — including security issues — across admin, accountant and inventory roles.",
    skills: ["HTML/CSS", "Node.js", "QA Testing", "Security Review"],
  },
  {
    role: "Vice President",
    company: "Algorand Blockchain Club, SRM Ramapuram",
    dates: "Present",
    description:
      "Leading the campus blockchain club — sessions, smart-contract challenges, and a growing builder community.",
    skills: ["Leadership", "Blockchain", "Smart Contracts"],
  },
];

/** Which coded concept scene fills the card's visual panel (components/scenes). */
export type SceneKey = "mantis" | "terrashield" | "roadvision" | "seal" | "visionspace" | "faber";

export interface Project {
  index: string;
  title: string;
  pitch: string;
  description: string;
  tech: string[];
  stat: string;
  repo: string;
  live?: string;
  scene: SceneKey;
  /** One-line description of the scene, for screen readers */
  sceneAlt: string;
  /** "r,g,b" tint of the ambient glow behind the stack while this card is active */
  glow: string;
}

export const projects: Project[] = [
  {
    index: "01",
    title: "MANTIS",
    pitch: "Assistive wayfinding prototype.",
    description:
      "Voice input + camera-based YOLOv8n object recognition + spoken guidance that helps visually impaired users find remembered objects.",
    tech: ["JavaScript", "YOLOv8n", "ONNX Runtime", "Web Speech API", "Android WebView"],
    stat: "On-device inference",
    repo: "https://github.com/Harih2007/mantis",
    scene: "mantis",
    sceneAlt:
      "Top-down room plan: sonar rings pulse from the user, a bracket locks onto a backpack and a dotted path guides them to it",
    glow: "251,191,36",
  },
  {
    index: "02",
    title: "TerraShield",
    pitch: "Invasive-species early warning.",
    description:
      "Citizens submit geo-tagged photos; Gemini Vision identifies species, satellite vegetation context scores the risk, and agent memory tracks spread over time.",
    tech: ["Gemini Vision", "Leaflet.js", "Agent Memory"],
    stat: "Geo-tagged intelligence",
    repo: "https://github.com/Harih2007/TerraShield",
    live: "https://terrashield.vercel.app",
    scene: "terrashield",
    sceneAlt:
      "Terrain contour map: invasive-species sightings spread outward from a hotspot while a satellite scan sweeps across and alert pins drop in",
    glow: "74,222,128",
  },
  {
    index: "03",
    title: "RoadVision",
    pitch: "Traffic-camera intelligence.",
    description:
      "License-plate detection with tamper validation — catches character manipulation and checks Indian RTO plate formats.",
    tech: ["YOLOv8", "Computer Vision"],
    stat: "Tamper validation",
    repo: "https://github.com/Harih2007/RoadVision",
    scene: "roadvision",
    sceneAlt:
      "Night road in perspective: scan brackets snap onto the number plates of three cars, two tagged valid and one tagged tampered",
    glow: "96,165,250",
  },
  {
    index: "04",
    title: "Seal",
    pitch: "Underwater species monitoring.",
    description:
      "Fish detection and ByteTrack tracking with optional species classification, cross-checked against OBIS occurrence records.",
    tech: ["YOLOv8", "ByteTrack"],
    stat: "OBIS cross-checked",
    repo: "https://github.com/harih2007/seal",
    scene: "seal",
    sceneAlt:
      "Deep water: fish swim past inside tracking boxes labelled with IDs, leaving dotted trails, over faint sonar rings",
    glow: "34,211,238",
  },
  {
    index: "05",
    title: "VisionSpace",
    pitch: "AI interior redesign.",
    description:
      "Upload a room photo, get lighting/style/object/full redesigns with depth and segmentation, explored in an interactive 3D workspace.",
    tech: ["Three.js", "AI Image Models"],
    stat: "Interactive 3D workspace",
    repo: "https://github.com/Harih2007/VisionSpace",
    scene: "visionspace",
    sceneAlt:
      "A room drawn as a bare wireframe on one side and furnished on the other, with a before-and-after slider sweeping across",
    glow: "167,139,250",
  },
];

export const featuredHackathon = {
  event: "Clash of Commits 2026",
  prize: "Web Development Track Prize (Special Mention)",
  context: "~150 teams · VIT Chennai · 24 hours",
  project: "Faber",
  pitch: "Figma, but offline.",
  description:
    "A Figma-style collaborative design tool built in 24 hours — real-time sync, offline-first merge, per-user undo.",
  repo: "https://github.com/Harih2007/Faber",
  live: "https://faber-hzp9.onrender.com",
  scene: "faber" as SceneKey,
  sceneAlt:
    "A design canvas where three named cursors draw a frame, type and move a note while a status pill flips from offline to synced",
} as const;

export interface HackathonRow {
  name: string;
  year: string;
  note: string;
}

export const hackathons: HackathonRow[] = [
  { name: "Hindsight Hackathon", year: "2026", note: "Agent memory wired into a species detection pipeline" },
  { name: "Cyberthon", year: "'26", note: "Cybersecurity-focused build sprint" },
  { name: "NxtGen Hackathon", year: "2026", note: "Rapid prototyping under pressure" },
  { name: "DevHub 1.0", year: "2026", note: "VIT Chennai builder sprint" },
  { name: "Hack to the Future", year: "2025", note: "First plunge into competitive building" },
];

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: "LANGUAGES", skills: ["Python", "TypeScript", "JavaScript", "Java", "HTML/CSS"] },
  { label: "FRAMEWORKS & CV", skills: ["Next.js", "React", "Leaflet.js", "Three.js", "YOLOv8", "ByteTrack"] },
  { label: "BACKEND & TOOLS", skills: ["Supabase", "MongoDB", "Git", "Render", "Railway", "VS Code", "Cursor"] },
  { label: "AI", skills: ["Google Gemini", "IBM watsonx", "Groq LLaMA 3", "Prompt Engineering"] },
  { label: "SECURITY", skills: ["Network Security Fundamentals", "Secure Coding", "Ethical Hacking Concepts"] },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export const certifications: Certification[] = [
  { title: "Cryptography and Network Security", issuer: "NPTEL, IIT Kharagpur", date: "Apr 2026" },
  { title: "Google Cloud Gen AI Academy APAC 2026, Cohort 2", issuer: "Certificate of Completion", date: "Jul 2026" },
  { title: "Google Cloud Gen AI Academy APAC 2026, Cohort 1", issuer: "Certificate of Participation", date: "May 2026" },
  { title: "Getting Started with Artificial Intelligence", issuer: "IBM", date: "Jan 2026" },
  { title: "Prompt like a Pro", issuer: "Google", date: "Nov 2025" },
];

export const writing = {
  title:
    "How I Wired Hindsight's Agent Memory Into a Species Detection Pipeline — and What the Alerts Map Taught Me",
  outlet: "dev.to",
  date: "Apr 2026",
  href: "https://dev.to/harih2007",
} as const;

export const contact = {
  headline: ["LET'S BUILD", "SOMETHING", "SECURE."],
  ctaLabel: "CONTACT ME",
  ctaHref: "https://mail.google.com/mail/?view=cm&fs=1&to=hariharan070620@gmail.com",
  copyright: "© 2026 Hariharan G V",
} as const;
