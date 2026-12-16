/**
 * Portfolio content for m-ahmad.com.
 *
 * Edit this file to change copy. Facts come from Muhammad Ahmad's CV
 * (public/Muhammad_Ahmad_CV.pdf). Do not add employers, dates, metrics,
 * or tools that are not on the CV.
 *
 * TODO(ahmad): add public product URLs.
 * Every selectedWork item below has `link: null`. When a real public URL
 * exists, set link to { href: "https://...", label: "Live product" }.
 *   - beyond-one-frontend — Beyond ONE product (eSIM / core frontend)
 *   - devpath — DevPath, if a public page can be shared
 *   - educative-enterprise — subscriptions, trials, and platform
 *   - educative-growth — signup, licensing, and editor
 *   - careem-operations — alerting and release tooling, if anything is public
 *   - breast-cancer-detection — demo or repository, if it should be public
 */

export type WorkLink = {
  href: string;
  label: string;
};

export type Outcome = {
  value: string;
  label: string;
};

export type SelectedWorkItem = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  points: string[];
  outcomes: Outcome[];
  stack: string[];
  link: WorkLink | null;
};

export type Role = {
  title: string;
  period: string;
  location: string;
  highlights: string[];
};

export type Job = {
  organization: string;
  roles: Role[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type ProfileLink = {
  label: string;
  href: string;
  external: boolean;
};

export const site = {
  name: "Muhammad Ahmad",
  givenName: "Muhammad",
  familyName: "Ahmad",
  role: "Senior Software Engineer",
  location: "Lahore",
  url: "https://m-ahmad.com",
  email: "ahmadbatti1091999@gmail.com",
  emailHref: "mailto:ahmadbatti1091999@gmail.com",
  phone: "+92-345-6259900",
  phoneHref: "tel:+923456259900",
  cvHref: "/Muhammad_Ahmad_CV.pdf",
  cvFilename: "Muhammad_Ahmad_CV.pdf",
  github: "https://github.com/muhammadahmadasifbhatti",
  linkedin: "https://www.linkedin.com/in/muhammad-ahmad-ai",
} as const;

export const nav = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#about", id: "about", label: "About" },
  { href: "#skills", id: "skills", label: "Skills" },
] as const;

export const hero = {
  kicker: "Senior Software Engineer",
  lede: "I build high-performance web applications and revenue-driven platforms with TypeScript, Next.js, Node.js, and Python. 6+ years of taking products from zero to one, across frontend, backend, payments, and CI/CD. System performance improved by up to 95%. Platforms used by thousands of users.",
  primaryCta: { href: "#work", label: "See shipped work" },
  secondaryCta: { href: site.cvHref, label: "Download CV" },
  metrics: [
    {
      value: "12s → 250ms",
      label: "Load time",
      detail: "Flutter to Next.js",
    },
    {
      value: "+60%",
      label: "Paid users",
      detail: "Beyond ONE",
    },
    {
      value: "−60%",
      label: "Failed transactions",
      detail: "Yuno payments",
    },
  ],
};

export const profileLinks: ProfileLink[] = [
  { label: "GitHub", href: site.github, external: true },
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "Email", href: site.emailHref, external: false },
];

export const sections = {
  work: { id: "work", kicker: "Selected work", title: "Shipped" },
  experience: { id: "experience", kicker: "Career", title: "Experience" },
  about: { id: "about", kicker: "Background", title: "About" },
  skills: { id: "skills", kicker: "Technologies", title: "Skills" },
} as const;

export const selectedWork: SelectedWorkItem[] = [
  {
    id: "beyond-one-frontend",
    title: "Core frontend, rebuilt in Next.js",
    meta: "Beyond ONE · Senior Software Engineer · Mar 2025 – Present",
    summary:
      "Rebuilt the core frontend from Flutter to Next.js, cutting load time from 12s to 250ms and increasing paid users by 60%.",
    points: [
      "Led the rollout of the Yuno payment provider, reducing failed transactions by 60%.",
      "Designed and implemented an affiliate program integration, increasing purchases by 10%.",
      "Improved SEO and UX with SSG/SSR, enabling faster conversions for eSIM purchases.",
      "Integrated Google Tag Manager (GTM) and built a custom cookie consent platform for analytics compliance.",
      "Partnered with DevOps to streamline CI/CD workflows using GitHub Actions.",
    ],
    outcomes: [
      { value: "12s → 250ms", label: "Load time" },
      { value: "+60%", label: "Paid users" },
      { value: "−60%", label: "Failed transactions" },
      { value: "+10%", label: "Purchases" },
    ],
    stack: [
      "Next.js",
      "SSG/SSR",
      "Yuno",
      "Google Tag Manager",
      "GitHub Actions",
    ],
    // TODO(ahmad): public URL for the Beyond ONE product.
    link: null,
  },
  {
    id: "devpath",
    title: "DevPath",
    meta: "Educative · Software Engineer II · Sep 2022 – Mar 2024",
    summary:
      "Led development of DevPath, a B2B platform, increasing B2B revenue by 15%.",
    points: [],
    outcomes: [{ value: "+15%", label: "B2B revenue" }],
    stack: [],
    // TODO(ahmad): public URL for DevPath, if one can be shared.
    link: null,
  },
  {
    id: "educative-enterprise",
    title: "Enterprise subscriptions and platform",
    meta: "Educative · Software Engineer II · Sep 2022 – Mar 2024",
    summary:
      "Designed subscription systems that contributed to 30% growth in enterprise revenue.",
    points: [
      "Implemented enterprise trials, increasing B2B customer acquisition by 70%.",
      "Migrated routing logic to Cloudflare Workers, improving response time by 80%.",
      "Reduced enterprise bugs by 80% through platform migration and system redesign.",
    ],
    outcomes: [
      { value: "+30%", label: "Enterprise revenue" },
      { value: "+70%", label: "B2B acquisition" },
      { value: "80% faster", label: "Response time" },
      { value: "−80%", label: "Enterprise bugs" },
    ],
    stack: ["Cloudflare Workers"],
    // TODO(ahmad): public URL for the Educative enterprise product, if one can be shared.
    link: null,
  },
  {
    id: "educative-growth",
    title: "Signup, licensing, and the editor",
    meta: "Educative · Software Engineer I · Jun 2021 – Sep 2022",
    summary:
      "Improved signup conversions by 50% by integrating OAuth (Google, LinkedIn, Okta).",
    points: [
      "Built an enterprise license rotation system that helped acquire 3+ major clients.",
      "Increased enterprise adoption by 15% through access control enhancements.",
      "Developed a WYSIWYG editor, improving internal productivity by 30%.",
      "Contributed UI/UX improvements that drove a 5–10% increase in paid users.",
    ],
    outcomes: [
      { value: "+50%", label: "Signup conversions" },
      { value: "3+", label: "Major clients" },
      { value: "+30%", label: "Internal productivity" },
      { value: "+5–10%", label: "Paid users" },
    ],
    stack: ["OAuth", "Google", "LinkedIn", "Okta"],
    // TODO(ahmad): public URL for Educative signup or the editor, if one can be shared.
    link: null,
  },
  {
    id: "careem-operations",
    title: "Alerting and release operations",
    meta: "Careem (Uber & e&) · Software Engineer II · Mar 2024 – Feb 2025",
    summary:
      "Built an automated alerting system with Python and Selenium, improving operational visibility.",
    points: [
      "Increased test coverage by 70%, improving release stability and lifting maturity-lock constraints.",
      "Reduced infrastructure cost by migrating scheduled jobs from AWS EC2 to GitHub Actions.",
    ],
    outcomes: [{ value: "+70%", label: "Test coverage" }],
    stack: ["Python", "Selenium", "AWS EC2", "GitHub Actions"],
    // TODO(ahmad): public URL for Careem alerting or ops tooling, if anything is public.
    link: null,
  },
  {
    id: "breast-cancer-detection",
    title: "Breast Cancer Detection System",
    meta: "Machine learning project",
    summary:
      "Built an ML-based diagnostic tool using AlexNet and GoogleNet, trained on 500+ mammograms.",
    points: ["Achieved 63% classification accuracy for early-stage detection."],
    outcomes: [
      { value: "63%", label: "Classification accuracy" },
      { value: "500+", label: "Mammograms" },
    ],
    stack: ["AlexNet", "GoogleNet"],
    // TODO(ahmad): demo or repository URL, if this project should be public.
    link: null,
  },
];

export const experience: Job[] = [
  {
    organization: "Beyond ONE",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Mar 2025 – Present",
        location: "Lahore",
        highlights: [
          "Rebuilt the core frontend from Flutter to Next.js, cutting load time from 12s to 250ms and increasing paid users by 60%.",
          "Led the rollout of the Yuno payment provider, reducing failed transactions by 60%.",
          "Designed and implemented an affiliate program integration, increasing purchases by 10%.",
          "Improved SEO and UX with SSG/SSR, enabling faster conversions for eSIM purchases.",
          "Integrated Google Tag Manager (GTM) and built a custom cookie consent platform for analytics compliance.",
          "Partnered with DevOps to streamline CI/CD workflows using GitHub Actions.",
        ],
      },
    ],
  },
  {
    organization: "Careem (Uber & e&)",
    roles: [
      {
        title: "Software Engineer II",
        period: "Mar 2024 – Feb 2025",
        location: "Lahore",
        highlights: [
          "Increased test coverage by 70%, improving release stability and lifting maturity-lock constraints.",
          "Reduced infrastructure cost by migrating scheduled jobs from AWS EC2 to GitHub Actions.",
          "Built an automated alerting system with Python and Selenium, improving operational visibility.",
        ],
      },
    ],
  },
  {
    organization: "Educative",
    roles: [
      {
        title: "Software Engineer II",
        period: "Sep 2022 – Mar 2024",
        location: "Lahore",
        highlights: [
          "Designed subscription systems that contributed to 30% growth in enterprise revenue.",
          "Led development of DevPath, a B2B platform, increasing B2B revenue by 15%.",
          "Implemented enterprise trials, increasing B2B customer acquisition by 70%.",
          "Migrated routing logic to Cloudflare Workers, improving response time by 80%.",
          "Reduced enterprise bugs by 80% through platform migration and system redesign.",
        ],
      },
      {
        title: "Software Engineer I",
        period: "Jun 2021 – Sep 2022",
        location: "Lahore",
        highlights: [
          "Improved signup conversions by 50% by integrating OAuth (Google, LinkedIn, Okta).",
          "Built an enterprise license rotation system that helped acquire 3+ major clients.",
          "Increased enterprise adoption by 15% through access control enhancements.",
          "Developed a WYSIWYG editor, improving internal productivity by 30%.",
          "Contributed UI/UX improvements that drove a 5–10% increase in paid users.",
        ],
      },
    ],
  },
];

export const about = {
  paragraphs: [
    "I grew up in Hafizabad, in the green Basmati rice fields, and I captained the district cricket team.",
    "An inter-district tournament ran through the exams that decide university admission in Pakistan. I sat the supplementaries, scored 60 percent, and went to the one university that would take that score: UCP.",
    "Computer science felt like the first cousin of maths, which to me is problem solving. I graduated with a silver medal.",
    "I still think about a product the way Steve Jobs did. See what a person needs, then walk that all the way back into the code.",
  ],
  education: {
    label: "Education",
    school: "University of Central Punjab, Lahore",
    credential: "BS Computer Science",
    period: "2017 – 2021",
    detail: "GPA 3.95 · Silver Medal",
  },
  awards: {
    label: "Awards",
    items: [
      "Winner – Tech Rumble (ACM UCP), 2018 and 2019",
      "Winner – Mindmation (IEEE UCP), 2020",
    ],
  },
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C/C++"],
  },
  {
    label: "Frameworks & Runtimes",
    items: ["Next.js", "React.js", "Node.js", "Flask", "TailwindCSS"],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS EC2",
      "GCP",
      "Cloudflare (Workers)",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    label: "Data & Testing",
    items: ["MySQL", "Redis", "Datastore", "Jest", "Selenium"],
  },
  {
    label: "Web & Product",
    items: [
      "SSR/SSG",
      "SEO",
      "OAuth (Google, LinkedIn, Okta)",
      "payment integrations",
      "GTM analytics",
    ],
  },
  {
    label: "Machine Learning",
    items: ["AlexNet", "GoogleNet (CNN image classification)"],
  },
];
