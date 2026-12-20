export const VALUES = [
  {
    word: "Innovation",
    line: "Encouraging creativity by building real-world solutions using modern web technologies.",
  },
  {
    word: "Collaboration",
    line: "Believing in the power of teamwork, open communication, and shared knowledge through open-source practices.",
  },
  {
    word: "Growth",
    line: "Emphasizing continuous learning, mentorship, and the personal development of every member through hands-on experience.",
  },
];

export const FACTS = [
  { label: "Founded", value: "2025 at Biratnagar International College" },
  { label: "Governed by", value: "BIC DevCorps" },
  { label: "Focus", value: "Full-stack web, open source, dev tooling & CI/CD" },
  { label: "Philosophy", value: "Zero-Cost, High-Value" },
];

export type EventTheme = "navy" | "crimson" | "aqua" | "red";

export interface DevSphereEvent {
  slug: string;
  number: string;
  title: string;
  kind: string;
  status: "upcoming" | "conducted";
  theme: EventTheme;
  date?: string;
  time?: string;
  venue?: string;
  speaker?: string;
  tagline: string;
  overview: string[];
  covered: string[];
  format: string;
  photos: string[];
}

export const EVENTS: DevSphereEvent[] = [
  {
    slug: "figma-101",
    number: "01",
    title: "Figma 101",
    kind: "Workshop",
    status: "conducted",
    theme: "crimson",
    tagline: "Interface design fundamentals for developers and designers alike.",
    overview: [
      "A hands-on introduction to Figma, giving students practical exposure to the design tool used across modern product teams.",
      "Participants moved from empty frames to structured, reusable interface layouts, learning how design and development meet in real projects.",
    ],
    covered: [
      "Frames, layout grids and visual hierarchy",
      "Auto Layout and reusable components",
      "Prototyping screen-to-screen flows",
      "Handing designs off to developers",
    ],
    format: "Hands-on workshop",
    photos: [],
  },
  {
    slug: "github-101",
    number: "02",
    title: "GitHub 101",
    kind: "Workshop",
    status: "conducted",
    theme: "navy",
    tagline: "Version control and collaboration, from the first commit.",
    overview: [
      "A practical session on Git and GitHub, the foundation of every collaborative and open-source workflow DevSphere runs.",
      "Students worked through the command line to create repositories, commit changes, branch, and open their first pull requests.",
    ],
    covered: [
      "Git basics on the command line",
      "Repositories, commits and branches",
      "Remotes, forks and pull requests",
      "Writing clear READMEs",
    ],
    format: "Hands-on workshop",
    photos: [],
  },
  {
    slug: "the-compass",
    number: "03",
    title: "The Compass",
    kind: "Orientation",
    status: "conducted",
    theme: "aqua",
    tagline: "Finding direction across the paths of modern tech.",
    overview: [
      "An orientation session helping students navigate the many directions a career in technology can take.",
      "The Compass mapped out how web development, design, open source and other domains fit together, and how to start building proof of work early.",
    ],
    covered: [
      "How tech domains connect in real teams",
      "Choosing a learning path deliberately",
      "Building a portfolio through real projects",
      "Getting involved in the community",
    ],
    format: "Talk & open Q&A",
    photos: [],
  },
  {
    slug: "pr-party",
    number: "04",
    title: "PR Party",
    kind: "Open-Source Sprint",
    status: "conducted",
    theme: "red",
    tagline: "Open, review and merge — together.",
    overview: [
      "A guided open-source sprint where members contribute pull requests to shared repositories in small teams.",
      "Beyond writing code, PR Party practised the full contribution workflow: picking issues, reviewing each other’s work, and resolving conflicts.",
    ],
    covered: [
      "Picking and claiming issues",
      "Branching and opening pull requests",
      "Peer code review",
      "Resolving merge conflicts",
    ],
    format: "Team sprint",
    photos: [],
  },
  {
    slug: "spotlight",
    number: "05",
    title: "Spotlight",
    kind: "Showcase",
    status: "conducted",
    theme: "navy",
    tagline: "A stage for the builders among us.",
    overview: [
      "A showcase putting student projects and the people behind them in front of the community.",
      "Builders walked through what they made, how they made it, and what they learned along the way.",
    ],
    covered: [
      "Live project demos",
      "Lessons from building and shipping",
      "Feedback from peers",
      "Finding collaborators",
    ],
    format: "Showcase & talks",
    photos: [],
  },
  {
    slug: "compass-2-0",
    number: "06",
    title: "Compass 2.0",
    kind: "Orientation",
    status: "conducted",
    theme: "aqua",
    tagline: "The Compass, expanded.",
    overview: [
      "The second edition of The Compass, going deeper into the paths students can take in tech.",
      "Building on the first edition, Compass 2.0 offered more focused guidance on skills, roadmaps and getting started with real work.",
    ],
    covered: [
      "Deeper looks at individual domains",
      "Practical learning roadmaps",
      "Preparing for opportunities in tech",
      "Questions from the community",
    ],
    format: "Talks & Q&A",
    photos: [],
  },
  {
    slug: "prompt-to-product",
    number: "07",
    title: "Prompt to Product",
    kind: "Workshop & Challenge",
    status: "conducted",
    theme: "crimson",
    date: "August 5, 2026",
    time: "11:00 AM onwards",
    venue: "BIC Lecture Hall",
    speaker: "Mr. Anish Sharma",
    tagline: "From an idea in a prompt to a working product.",
    overview: [
      "A hands-on AI-assisted web application ('vibe coding') workshop with live challenges and sponsor giveaways — rescheduled from its original July 29, 2026 date.",
      "Led by Mr. Anish Sharma, participants turned a prompt and real constraints into working, polished web products with support from community partners including Zynex Digital, SR, Kitli, Ingshara, and Pakwaan.",
    ],
    covered: [
      "AI-assisted web application workflows",
      "Turning a brief into a working plan",
      "Design fidelity, usability and rapid iteration",
      "Live build challenges & presenting the final product",
    ],
    format: "Hands-on workshop & challenge",
    photos: [],
  },
  {
    slug: "beyond-the-api",
    number: "08",
    title: "Beyond the API",
    kind: "Tech Session",
    status: "conducted",
    theme: "navy",
    date: "August 12, 2026",
    time: "2:00 PM",
    venue: "SR-01 Wolves, BIC",
    tagline: "Backend development, HTTP, databases and architecture.",
    overview: [
      "A collaborative backend development session run with BIC DevCorps exploring what happens behind the interface.",
      "Open to everyone interested in backend fundamentals and free & open-source software (FOSS), the session unpacked APIs, data storage and system architecture.",
    ],
    covered: [
      "HTTP fundamentals and designing APIs",
      "Databases and data modeling basics",
      "Backend system architecture",
      "Open-source backend tooling",
    ],
    format: "Technical session",
    photos: [],
  },
  {
    slug: "devfest-pitch-2026",
    number: "09",
    title: "BIC DevFest Pitch 2026",
    kind: "Pitch Event",
    status: "conducted",
    theme: "red",
    date: "August 26, 2026",
    time: "11:00 AM onwards",
    venue: "BIC, Bhrikuti Chowk",
    tagline: "Where communities turn ideas into impact.",
    overview: [
      "A collaborative community idea-pitching event hosted by Biratnagar International College featuring DevSphere alongside AI Horizon, BIC Converge, and InCognitus.",
      "Student teams pitched event concepts to earn support to plan and organize their own event at BIC.",
    ],
    covered: [
      "Pitching community-driven event ideas",
      "Cross-community collaboration across BIC",
      "Turning concepts into actionable event plans",
      "Earning backing to host a campus event",
    ],
    format: "Community pitch event",
    photos: [],
  },
  {
    slug: "level-zero",
    number: "10",
    title: "Level Zero",
    kind: "Kickoff Event",
    status: "conducted",
    theme: "aqua",
    date: "December 17, 2026",
    time: "2:00 PM onwards",
    venue: "BIC Lecture Hall",
    tagline: "Your 1st step in BIC — no experience needed.",
    overview: [
      "A beginner-oriented tech community kickoff event welcoming students with no prior experience required — just curiosity and the willingness to begin.",
      "Held in the BIC Lecture Hall with interactive challenges, games and giveaways including movie tickets and food vouchers, Level Zero introduced newcomers to DevSphere and BIC DevCorps.",
    ],
    covered: [
      "Getting started with DevSphere & BIC DevCorps",
      "Meeting student builders across departments",
      "Interactive challenges and games",
      "How to get involved with future events",
    ],
    format: "Kickoff & interactive games",
    photos: [],
  },
];

export interface Milestone {
  marker: string;
  label: string;
  title: string;
  text: string;
  photo?: string;
  slug?: string;
}

export const JOURNEY: Milestone[] = [
  {
    marker: "2025",
    label: "The beginning",
    title: "DevSphere is founded",
    text: "Established at Biratnagar International College as a student-led web and open-source community under BIC DevCorps.",
  },
  ...EVENTS.map((e) => ({
    marker: e.number,
    label: e.kind,
    title: e.title,
    text: e.tagline,
    photo: e.photos[0],
    slug: e.slug,
  })),
  {
    marker: "2027",
    label: "What’s next",
    title: "Founding phase completes",
    text: "Leadership moves to a semester-cycle progression — earned through contribution, not tenure.",
  },
];

export type RoleKey = "advisor" | "leader" | "head" | "colead" | "steering" | "general";

export const ROLE_INFO: Record<RoleKey, { title: string; summary: string; duties: string[] }> = {
  advisor: {
    title: "Community Advisor (Alumni)",
    summary:
      "Distinguished alumni who provide strategic mentorship, professional guidance and institutional memory.",
    duties: [
      "Mentor current leadership",
      "Share professional guidance",
      "Preserve community history",
      "Advisory only — no voting rights",
    ],
  },
  leader: {
    title: "Community Leader",
    summary:
      "The highest authority in the student leadership structure and the primary liaison with BIC DevCorps.",
    duties: [
      "Set direction and priorities",
      "Coordinate across departments",
      "Represent the community externally",
      "Liaise with BIC DevCorps",
    ],
  },
  head: {
    title: "Department Head",
    summary: "Manages execution within a department and reports to the Community Leaders.",
    duties: [
      "Manage departmental execution",
      "Create and assign tasks",
      "Monitor progress",
      "Support member growth",
    ],
  },
  colead: {
    title: "Department Co-Lead",
    summary: "Shares leadership of a department alongside its Head.",
    duties: [
      "Co-manage departmental execution",
      "Coordinate members and workflows",
      "Step in for the Head when needed",
      "Report to Community Leaders",
    ],
  },
  steering: {
    title: "Steering Member",
    summary: "Experienced contributors who execute high-priority work and guide newer members.",
    duties: [
      "Lead high-priority tasks",
      "Guide junior members",
      "Vote on community initiatives",
      "Contribute to planning",
    ],
  },
  general: {
    title: "General Member",
    summary: "The foundation of the community — active learners who build, attend and grow.",
    duties: [
      "Contribute to projects",
      "Attend events and syncs",
      "Learn through hands-on work",
      "Grow toward Steering Member",
    ],
  },
};

export interface Person {
  id: string;
  role: RoleKey;
  name?: string;
  department?: string;
}

export interface Department {
  name: string;
  focus: string;
  head: Person;
  coLeads: Person[];
}

export interface Term {
  id: "2025/26" | "2026/27";
  label: string;
  note: string;
  advisors: Person[];
  leaders: Person[];
  departments: Department[];
  steering: Person[];
  general: Person[];
}

const DEPARTMENTS = [
  { name: "Technical", focus: "Web builds, repositories, tooling & CI/CD" },
  { name: "Media & Design", focus: "Brand, visuals and storytelling" },
  { name: "Events & Operations", focus: "Workshops, logistics and run-of-show" },
  { name: "Outreach", focus: "Community, partnerships and recruitment" },
];

function buildTerm(id: Term["id"], label: string, note: string, withAdvisor: boolean): Term {
  const p = (suffix: string, role: RoleKey, department?: string): Person => ({
    id: `${id}-${suffix}`,
    role,
    department,
  });
  return {
    id,
    label,
    note,
    advisors: withAdvisor ? [p("adv-1", "advisor")] : [],
    leaders: [p("lead-1", "leader"), p("lead-2", "leader")],
    departments: DEPARTMENTS.map((d, i) => ({
      ...d,
      head: p(`d${i}-head`, "head", d.name),
      coLeads: [p(`d${i}-co1`, "colead", d.name)],
    })),
    steering: Array.from({ length: 6 }, (_, n) => p(`s${n}`, "steering")),
    general: Array.from({ length: 12 }, (_, n) => p(`g${n}`, "general")),
  };
}

export const TERMS: Term[] = [
  buildTerm(
    "2025/26",
    "Founding term",
    "The first leadership of DevSphere, setting its vision, structure and culture.",
    false,
  ),
  buildTerm(
    "2026/27",
    "Second term",
    "Completing the two-year founding phase and preparing the next generation of leaders.",
    true,
  ),
];

export const JOIN_STEPS = [
  { title: "Apply", text: "Submit an application form sharing your interest in the community." },
  { title: "Meet", text: "A short conversation with Department Heads or Steering Members." },
  { title: "Build", text: "Complete a small task or exercise, where required." },
  {
    title: "Onboard",
    text: "Orientation, an introduction to departments, and a home in one of them.",
  },
];

export const SOCIALS = [
  { platform: "Discord", handle: "dsc.gg/devsphere", href: "https://dsc.gg/devsphere" },
  { platform: "Instagram", handle: "@bic.devsphere", href: "https://instagram.com/bic.devsphere" },
  {
    platform: "LinkedIn",
    handle: "bic-devsphere",
    href: "https://www.linkedin.com/company/bic-devsphere",
  },
];
