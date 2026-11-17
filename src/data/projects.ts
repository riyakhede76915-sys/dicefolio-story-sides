/**
 * My Work — editable project list.
 *
 * To add a project, copy one object below and fill it in. Leave a field as `null`
 * (or an empty array) when the detail isn't available yet: the site shows it as a
 * clearly marked placeholder instead of inventing anything.
 *
 * Images: add files under src/assets (or any https URL) and list them in `images`.
 */
export const CATEGORIES = [
  "PR & Media",
  "Social Media & Digital Communication",
  "Event Management",
  "Creative Projects",
  "Hosting & Communication",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  id: string;
  title: string;
  category: Category;
  /** e.g. "2025" or "2022–2023"; null when not yet added */
  year: string | null;
  role: string | null;
  description: string;
  /** Shown when the card is expanded. Empty = placeholder. */
  details: string[];
  images: { src: string; alt: string }[];
};

export const PROJECTS: Project[] = [
  {
    id: "archer-pr",
    title: "Archer Public Relations, Indore",
    category: "PR & Media",
    year: "2025",
    role: "Public Relations Intern (June–December 2025, 7 months)",
    description:
      "Public relations internship with exposure to media handling, press release drafting, press conference processes, client interviews and crisis-related communication.",
    details: [
      "Media handling",
      "Press release drafting",
      "Press conference processes",
      "Client interviews",
      "Crisis-related communication",
    ],
    images: [],
  },
  {
    id: "skillgenic",
    title: "Skillgenic, Indore",
    category: "Social Media & Digital Communication",
    year: "2024",
    role: "Social Media Manager Intern (1 month)",
    description: "Internship covering social media management and digital communication.",
    details: ["Social media management", "Digital communication"],
    images: [],
  },
  {
    id: "piff",
    title: "Prestige International Film Festival",
    category: "Event Management",
    year: "2022–2023",
    role: "Marketing",
    description: "Managed marketing for the Prestige International Film Festival.",
    details: [],
    images: [],
  },
  {
    id: "social-media-conclave",
    title: "Social Media Conclave, DAVV, Indore",
    category: "Event Management",
    year: "2022",
    role: "Volunteer",
    description: "Volunteered at the Social Media Conclave held at DAVV, Indore.",
    details: [],
    images: [],
  },
  {
    id: "short-film",
    title: "Short Film — Art Direction",
    category: "Creative Projects",
    year: null,
    role: "Art direction",
    description: "Managed art direction for a short film.",
    details: [],
    images: [],
  },
  {
    id: "news-bulletin",
    title: "News Bulletin",
    category: "Hosting & Communication",
    year: null,
    role: "Host",
    description: "Hosted a news bulletin.",
    details: [],
    images: [],
  },
  {
    id: "hindi-debate",
    title: "Hindi Debate Competition",
    category: "Hosting & Communication",
    year: null,
    role: "Host",
    description: "Hosted a Hindi debate competition at school.",
    details: [],
    images: [],
  },
  {
    id: "spell-bee",
    title: "Interschool Spell Bee Competitions",
    category: "Hosting & Communication",
    year: null,
    role: "Participant",
    description: "Participated in interschool Spell Bee competitions.",
    details: [],
    images: [],
  },
];
