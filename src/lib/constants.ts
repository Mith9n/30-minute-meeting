/**
 * Single source of truth for personal data, copy and design tokens.
 * Change text/links/colors here — the UI reads everything from this file.
 */

export const person = {
  name: "Maruf Hasan Mithon",
  role: "Full Stack Developer",
  siteUrl: "https://30-minute-meeting.vercel.app",
  timezone: "Asia/Dhaka",
  location: "Gazipur, Bangladesh",
  email: "marufmithon09@gmail.com",
} as const;

export const links = {
  home: "/",
  booking: "/30-min",
  projects: "/projects",
  experience: "/experience",
  education: "/education",
  admin: "/admin",
  adminLogin: "/admin/login",
  calLink: "maruf-mithon/30min",
  calDirect: "https://cal.com/maruf-mithon/30min",
  whatsapp: "https://wa.me/8801799896713",
  telegram: "https://t.me/Mi3hon",
  github: "https://github.com/Mith9n",
  linkedin: "https://www.linkedin.com/in/maruf-hasan-mithon",
  resume: "/resources/resume/Maruf_Hasan_Mithon_Resume.pdf",
  avatar: "/resources/avatar/profile_img.jpeg",
  ogImage: "/brand/30-minute-meeting.webp",
} as const;

/** Dark purple palette — mirrors the tokens in globals.css. */
export const colors = {
  page: "#050407",
  surface: "#0B0711",
  accent: "#A624F5",
  accentLight: "#C770FF",
  accentDeep: "#8B16DB",
  buttonTop: "#B53BFF",
  buttonBottom: "#8B16DB",
  muted: "#A89FB8",
  whatsappBg: "rgba(37, 211, 102, 0.15)",
  whatsappText: "#4ADE80",
  telegramBg: "rgba(56, 170, 235, 0.15)",
  telegramText: "#5BC0F8",
} as const;

export const navItems = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Experience", href: "/experience", icon: "experience" },
  { label: "Education", href: "/education", icon: "education" },
  { label: "Admin", href: "/admin", icon: "admin" },
] as const;

export const navMenu = {
  open: "Open menu",
  close: "Close menu",
  title: "Menu",
  resume: "Resume",
  book: "Book a 30-min call",
  note: "Free · 30 min · Google Meet",
} as const;

export const bookingPage = {
  seoTitle: "Connect with Maruf Hasan Mithon — Book a Free 30-Min Call",
  seoDescription:
    "Open for collaboration, opportunities, and new connections. Book a free 30-minute call with Maruf Hasan Mithon to discuss your idea, project, or proposal. No pressure. Just a conversation.",
  seoKeywords: [
    "full stack developer",
    "nextjs",
    "react",
    "postgresql",
    "mongodb",
    "saas",
    "ecommerce",
    "Bangladesh",
    "web developer",
    "Maruf Hasan Mithon",
  ],
  ogImageAlt: "Connect with Maruf Hasan Mithon — 30-min call",
  badge: "Open for Collaboration",
  headingLead: "Let's",
  headingHighlight: "Connect",
  description:
    "Have an opportunity to discuss or an idea to collaborate on? Let's talk for 30 minutes and see how we can work together.",
  pill: {
    left: "No pressure. Just a conversation",
    right: "Free 30-min Call",
  },
  contactLead: "Select a date and time below, or message directly on",
  embedNote: "Connecting with Google Calendar & Google Meet",
  loadingLabel: "Loading booking calendar...",
  footerLeft: "Real-time availability synced with Google Calendar",
  footerRight: "Direct link",
  avatarAlt: "Portrait of Maruf Hasan Mithon",
} as const;

export const homePage = {
  seoTitle: "Maruf Hasan Mithon — Full Stack Developer",
  seoDescription:
    "Maruf Hasan Mithon is a full-stack web engineer from Gazipur, Bangladesh, building end-to-end business solutions, marketplaces, booking and real-time systems with Next.js, TypeScript and Node.js.",
  badge: "Available for work",
  heroHey: "Hey, I'm",
  heroName: "Mithon",
  heroRole: "Full Stack Developer",
  heroLineOne: "Building SaaS, E-commerce &",
  heroLineTwo: "AI-powered web apps",
  intro:
    "Full-stack web engineer and Computer Science student who turns business problems into complete, user-focused web products — from frontend and backend to deployment.",
  heroTech: [
    "React.js",
    "Next.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "TypeScript",
  ],
  aboutTitle: "From C to",
  aboutHighlight: "shipped products",
  about: [
    {
      before:
        "I'm a Web Developer, Designer, and Tech Enthusiast from ",
      strong: "Gazipur, Bangladesh",
      after: ".",
    },
    {
      before:
        "I enjoy building modern web applications and exploring new technologies. My focus is on creating clean, responsive, high-performance web products, scalable APIs, and intuitive user interfaces.",
      strong: "",
      after: "",
    },
    {
      before: "I mainly work with ",
      strong:
        "React.js, Next.js, Express.js, PostgreSQL, MongoDB, Tailwind CSS, and TypeScript",
      after: ".",
    },
  ],
  aboutTimeline: [
    {
      label: "University",
      period: "First year",
      body: "My programming journey started during my first year at university, where I was introduced to C and C++.",
    },
    {
      label: "Competitive programming",
      period: "LeetCode · HackerRank · Codeforces",
      body: "I explored competitive programming and solved problems on those platforms, gradually developing my logical thinking and problem-solving skills.",
    },
    {
      label: "ICPC Asia Dhaka Regional",
      period: "2024",
      body: "I participated in the ICPC Asia Dhaka Regional Contest at Daffodil International University (DIU). It was a valuable experience that introduced me to the competitive programming environment.",
    },
    {
      label: "Web development",
      period: "June 2026",
      body: "My dedicated web development journey started in June 2026. I began exploring HTML, CSS and JavaScript, gradually moving into modern frontend and backend technologies.",
    },
    {
      label: "Today",
      period: "Full-stack · FDE",
      body: "I'm focused on full-stack web development, building real-world applications, developing scalable APIs and continuously improving my technical skills. I love turning ideas into functional digital experiences. Alongside that, I'm exploring forward-deployed engineering (FDE) — staying close to the problem and the people who own it, shipping fast and shaping the product as I build.",
    },
  ],
  aboutQuote:
    "The best time to start was yesterday. The second best time is right now.",
  experienceKicker: "01 — Experience",
  experienceTitle: "Engineering in production.",
  experienceHighlight: "Real users, real load.",
  educationKicker: "02 — Education",
  educationTitle: "Where I'm learning",
  skillsKicker: "03 — Toolkit",
  skillsTitle: "Tools I",
  skillsHighlight: "reach for",
  achievementsKicker: "04 — Leadership",
  achievementsTitle: "Beyond the code",
  processKicker: "05 — How I work",
  processTitle: "From first conversation",
  processHighlight: "to production launch.",
  processSteps: [
    {
      number: "01",
      title: "Discovery call",
      body: "Thirty minutes on what you're building, who it's for and what has to be true for it to work. You leave with a clear next step either way.",
      meta: "Free · 30 min · Google Meet",
    },
    {
      number: "02",
      title: "Proposal & scope",
      body: "I map the screens, the data model and the API surface, then send a scope with milestones, timeline and a price you can plan around.",
      meta: "Screens · Schema · Milestones",
    },
    {
      number: "03",
      title: "Build & review",
      body: "The work happens on a live preview you can open in your browser, not in screenshots. You review real behaviour each week and change your mind while it's still cheap.",
      meta: "Weekly builds · Live preview",
    },
    {
      number: "04",
      title: "Launch & handover",
      body: "Deploy, then hand over the repository, the environment variables and a short document on how everything fits together. I stay on for the first round of fixes.",
      meta: "Deploy · Repo · Docs",
    },
  ],
  stickyCta: {
    label: "Open to project work & new collaborations",
    button: "Book a 30 min call",
  },
  ctaTitle: "Have an idea worth building?",
  ctaBody:
    "Let's spend 30 minutes on it — no pressure, no pitch. Just a conversation about what you want to ship.",
  ctaButton: "Book a free 30-min call",
} as const;

export const adminPage = {
  seoTitle: "Admin — Maruf Hasan Mithon",
  signOut: "Sign out",
  sessionNote: "Signed in · session expires in 8 hours",
  kicker: "Admin · local draft",
  title: "Project studio",
  highlight: "for the catalogue",
  intro:
    "Edit the project catalogue in this browser, then copy the generated TypeScript into src/lib/projects.ts to publish it. Your draft is kept in this browser only.",
  notice:
    "Nothing here is published on its own — copy the generated code, paste it over the projects array in src/lib/projects.ts and redeploy.",
  stats: {
    projects: "Projects",
    running: "Running",
    privateRepos: "Private repos",
    categories: "Categories",
  },
  actions: {
    add: "Add project",
    reset: "Reset draft",
    copy: "Copy projects.ts",
    copied: "Copied",
    showCode: "Show generated code",
  },
  editorTitle: "Catalogue",
  editorNote:
    "Click a project to edit it. The order here is the order used on /projects.",
  emptyState: "The catalogue is empty — add a project to get started.",
  labels: {
    slug: "Slug",
    title: "Title",
    description: "Description",
    year: "Year",
    categories: "Categories",
    thumbnail: "Thumbnail path",
    repo: "Repository",
    status: "Status",
    liveUrl: "Live URL",
    githubUrl: "GitHub URL",
    techStack: "Tech stack",
    highlights: "Highlights",
  },
  hints: {
    techStack: "comma separated",
    highlights: "one per line",
    thumbnail: "/resources/projects/<file>.webp",
  },
  statusOptions: [
    { value: "", label: "No badge" },
    { value: "running", label: "Running" },
    { value: "building", label: "Building" },
  ],
  repoOptions: [
    { value: "public", label: "Public repo" },
    { value: "private", label: "Private repo" },
  ],
} as const;

export const adminLogin = {
  seoTitle: "Admin sign in — Maruf Hasan Mithon",
  kicker: "Admin access",
  title: "Sign in",
  highlight: "to the studio",
  intro:
    "This area edits the project catalogue. Enter the admin password to continue.",
  passwordLabel: "Password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  submit: "Sign in",
  pending: "Checking…",
  backHome: "← Back to the site",
  errors: {
    invalid: "That password is not right. Try again.",
    "not-configured":
      "Admin sign-in is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET, then restart the server.",
  },
} as const;

/** Work history — keep newest first. */
export const experience = [
  {
    role: "Web Developer",
    company: "Pixwelz LTD",
    period: "Nov 2026 — Present",
    current: true,
    summary:
      "Building and maintaining production web applications end to end, from interface details to backend features.",
    points: [
      "Build and maintain frontend and backend features for production web applications using React, Next.js and Node.js.",
      "Implement new features and improve existing functionality to enhance usability and performance of live products.",
      "Collaborate with the team using Git and GitHub for code reviews and version control to deliver reliable, user-focused solutions.",
    ],
    stack: ["React", "Next.js", "Node.js", "Git"],
  },
] as const;

/** Education — keep newest first. */
export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "German University Bangladesh (GUB)",
    period: "2023 — 2027",
    detail: "CGPA 3.40 / 4.00 after 6 semesters",
  },
] as const;

/** Grouped skill chips for the home page. */
export const skillGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "C", "C++"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "ShadCN", "Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Better Auth", "Socket.IO"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "Concepts",
    items: ["OOP", "Data Structures", "Algorithms"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Claude", "OpenCode"],
  },
] as const;

export const achievements = [
  { role: "Vice President", org: "GUB Programming Club", detail: "" },
  { role: "Campus Ambassador", org: "NonAcademy", detail: "" },
  {
    role: "ICPC Participant",
    org: "ICPC Asia Dhaka Regional 2024",
    detail: "Team GUB_Zettabyte",
  },
] as const;
