/**
 * Projects data — one typed source of truth.
 * Adding a project = adding one object here; the UI never hardcodes counts.
 */

export type ProjectCategory =
  | "Full Stack"
  | "SaaS & Web Apps"
  | "E-Commerce"
  | "AI / Web3";

export const projectCategories: ProjectCategory[] = [
  "Full Stack",
  "SaaS & Web Apps",
  "E-Commerce",
  "AI / Web3",
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  year: number;
  categories: ProjectCategory[];
  /** /resources/projects/<file>.webp — falls back to a dark name placeholder when absent. */
  thumbnail?: string;
  repo: "public" | "private";
  status?: "running" | "building";
  liveUrl?: string;
  githubUrl?: string;
  techStack?: string[];
  /** Longer bullets shown on the detail page only. */
  highlights?: string[];
};

export const projects: Project[] = [
  {
    slug: "yesly",
    title: "Yesly — Wedding Planning & Vendor Marketplace",
    description:
      "A marketplace where couples discover wedding vendors, compare services and send booking requests that vendors track from enquiry to confirmation.",
    year: 2026,
    categories: ["Full Stack", "E-Commerce"],
    thumbnail: "/resources/projects/yesly-home.webp",
    repo: "public",
    status: "running",
    liveUrl: "https://yesly-client-site.vercel.app",
    githubUrl: "https://github.com/Mith9n/yesly-client-site",
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    highlights: [
      "Built a marketplace where couples discover wedding services and send booking requests directly to vendors.",
      "Implemented vendor listings, service search and filtering, and a booking request workflow with status tracking.",
      "Designed separate role-based dashboards and authentication for couples and vendors.",
    ],
  },
  {
    slug: "mediqueue",
    title: "MediQueue — Doctor Appointment & Smart Queue",
    description:
      "A healthcare platform for booking doctor appointments and making patient queues predictable, with live queue position pushed over Socket.IO.",
    year: 2026,
    categories: ["SaaS & Web Apps", "Full Stack"],
    thumbnail: "/resources/projects/mediqueue.webp",
    repo: "private",
    techStack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Socket.IO",
      "ShadCN",
      "Motion",
    ],
    highlights: [
      "Developed a healthcare platform for booking doctor appointments and making patient queues more predictable.",
      "Integrated real-time queue updates with Socket.IO, so patients see their live position without refreshing.",
      "Implemented secure authentication with Better Auth and a responsive UI with ShadCN and Motion.",
    ],
  },
  {
    slug: "bookclub",
    title: "Bookclub — Neighbourhood Library & Lending",
    description:
      "A small online library: readers add the books they love, browse the shared shelf by genre and borrow a copy for fourteen days, backed by its own API.",
    year: 2026,
    categories: ["SaaS & Web Apps", "Full Stack"],
    thumbnail: "/resources/projects/bookclub.webp",
    repo: "public",
    status: "running",
    liveUrl: "https://client-site-ruby.vercel.app",
    githubUrl: "https://github.com/Mith9n/client-site",
    techStack: ["Next.js", "TypeScript", "Express.js", "MongoDB"],
    highlights: [
      "Built a shared library catalogue where readers add titles and browse 50+ books across ten genre shelves.",
      "Implemented a fourteen-day borrowing flow with per-copy availability, my-books and my-borrows views.",
      "Split the product into a Next.js client and a separate Express API for catalogue, auth and loans.",
    ],
  },
];

export type UpcomingProject = {
  title: string;
  description: string;
  releaseTarget: string;
  categories: ProjectCategory[];
};

export const upcomingProjects: UpcomingProject[] = [];

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  year: number;
  tags: string[];
  image?: string;
  liveUrl?: string;
};

export const caseStudies: CaseStudy[] = [];

/** Categories actually used by the data, with counts, for the filter row. */
export function categoryCounts() {
  const counts = new Map<ProjectCategory, number>();
  for (const project of projects) {
    for (const category of project.categories) {
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }
  }
  return counts;
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
