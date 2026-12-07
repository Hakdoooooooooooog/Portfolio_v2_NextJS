import {
  TAboutData,
  TCertificate,
  TExperienceData,
  TNavigationLink,
  TProjectData,
  TSkillCategory,
  TSocialLink,
} from "../types";

export const navLinks: TNavigationLink[] = [
  { label: "Home", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experiences" },
  { label: "About", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const stack: readonly string[] = [
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "AWS",
];

export const sectionNumbers: Record<string, string> = {
  about: "00",
  projects: "01",
  experiences: "02",
  skills: "03",
  contact: "04",
};

export const RESUME_URL =
  "https://drive.google.com/file/d/1AkTlqKIMGDQVnbBBLfmYqtrznzSysXEQ/view";

export const CONTACT_EMAIL = "hicap.darenzjasper@gmail.com";

export const SITE_URL = "https://darenzhicap.netlify.app";

export const aboutData: TAboutData = {
  greeting: "Darenz Jasper A. Hicap",
  name: "Darenz Jasper A. Hicap",
  headline: "Building reliable full-stack web apps and cloud infrastructure.",
  subheadline:
    "BS IT graduate (Cum Laude) from Cavite State University. Former IT Help Desk Specialist turned Full-Stack Developer—experienced in shipping B2B web platforms, internal tools, and automated AWS deployments.",
  availability:
    "Available for Full-Stack & Backend Engineering roles — Cavite / Remote",
  location: "Cavite, Philippines",
  timezone: "UTC+8",
  email: CONTACT_EMAIL,
  narrative: [
    "I started in IT support—troubleshooting hardware, networks, and access tickets—before moving into full-stack engineering. That background shapes how I build: I care just as much about clean data models and reliable deployments as I do about keeping the interface fast for the person using it all day. Most of my work is in TypeScript across Next.js, NestJS, PostgreSQL, and AWS, with a focus on code that is easy for the next engineer to read and debug.",
  ],
  currently: [
    {
      label: "Building",
      detail:
        "New workflow improvements and polish for TicketSupport (live at ticketsupport-helpdesk.vercel.app).",
    },
    {
      label: "Learning",
      detail:
        "Japanese (Hiragana & Genki I) and deeper Next.js/NestJS architecture.",
    },
    {
      label: "Exploring",
      detail: "Practical AI workflows for faster prototyping and testing.",
    },
  ],
  stack,
  profileImage: {
    src: "/images/profile.webp",
    alt: "Darenz Jasper A. Hicap in a navy blue suit, white collared shirt, and blue tie.",
  },
};

export const socialLinks: readonly TSocialLink[] = [
  {
    label: "GitHub",
    handle: "@Hakdoooooooooooog",
    href: "https://github.com/Hakdoooooooooooog",
    type: "github",
  },
  {
    label: "LinkedIn",
    handle: "darenz-jasper-hicap",
    href: "https://www.linkedin.com/in/darenz-jasper-hicap",
    type: "linkedin",
  },
];

export const skillCategories: TSkillCategory[] = [
  {
    label: "Frontend",
    skills: [
      { src: "/images/skills/ts.webp", name: "TypeScript" },
      { src: "/images/skills/react.webp", name: "React" },
      { src: "/images/skills/next-js.webp", name: "Next.js" },
      { src: "/images/skills/tailwind-css.webp", name: "Tailwind CSS" },
      { src: "/images/skills/zustand.webp", name: "Zustand" },
      { src: "/images/skills/react-query.webp", name: "React Query" },
      { src: "/images/skills/zod.webp", name: "Zod" },
    ],
  },
  {
    label: "Backend & Data",
    skills: [
      { src: "/images/skills/nest-js.webp", name: "NestJS" },
      { src: "/images/skills/nodejs-express-js.webp", name: "Node.js" },
      { name: "Express" },
      { src: "/images/skills/java.webp", name: "Java" },
      { src: "/images/skills/prisma.webp", name: "Prisma" },
      { src: "/images/skills/postgresql.webp", name: "PostgreSQL" },
      { src: "/images/skills/mysql.webp", name: "MySQL" },
      { src: "/images/skills/redis.webp", name: "Redis" },
    ],
  },
  {
    label: "Cloud & Platform",
    skills: [
      { src: "/images/skills/aws.webp", name: "AWS" },
      { src: "/images/skills/terraform.webp", name: "Terraform" },
      { src: "/images/skills/docker.webp", name: "Docker" },
      { src: "/images/skills/git.webp", name: "Git" },
    ],
  },
];

export const CertificatesData: TCertificate[] = [
  {
    id: 1,
    src: "/images/certificates/DICT_Basic-Level-of-Cloud-Computing.webp",
    alt: "DICT Basic Level of Cloud Computing Certificate",
    metadata: {
      title: "DICT Basic Level of Cloud Computing",
      description:
        "Certificate for completing the basic level of cloud computing.",
      date: "2024-12-26",
      issuer: "Department of Information and Communications Technology (DICT)",
      tags: ["Cloud", "Cloud Computing", "Basic Concepts", "DICT"],
      image: "/images/certificates/DICT_Basic-Level-of-Cloud-Computing.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 2,
    src: "/images/certificates/DICT_Intermediate-Level-of-Cloud-Computing.webp",
    alt: "DICT Intermediate Level of Cloud Computing Certificate",
    metadata: {
      title: "DICT Intermediate Level of Cloud Computing",
      description:
        "Certificate for completing the intermediate level of cloud computing.",
      date: "2024-12-31",
      issuer: "Department of Information and Communications Technology (DICT)",
      tags: ["Cloud", "Cloud Computing", "Intermediate Concepts", "DICT"],
      image:
        "/images/certificates/DICT_Intermediate-Level-of-Cloud-Computing.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 3,
    src: "/images/certificates/DICT_Web-Development-Principles-and-Introduction-to-HTML.webp",
    alt: "DICT Web Development Principles and Introduction to HTML Certificate",
    metadata: {
      title: "DICT Web Development Principles and Introduction to HTML",
      description:
        "Certificate for completing the web development principles and introduction to HTML course.",
      date: "2024-07-03",
      issuer: "Department of Information and Communications Technology (DICT)",
      tags: ["Web", "Web Development", "HTML", "DICT"],
      image:
        "/images/certificates/DICT_Web-Development-Principles-and-Introduction-to-HTML.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 4,
    src: "/images/certificates/Flexisource-Mastering-React-from-Essentials-to-Advanced-Optimization.webp",
    alt: "Flexisource Mastering React from Essentials to Advanced Optimization Certificate",
    metadata: {
      title:
        "Flexisource Mastering React from Essentials to Advanced Optimization",
      description:
        "Certificate for mastering React from essentials to advanced optimization.",
      date: "2024-11-16",
      issuer: "Flexisource",
      tags: ["React", "Advanced Optimization", "Flexisource"],
      image:
        "/images/certificates/Flexisource-Mastering-React-from-Essentials-to-Advanced-Optimization.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 5,
    src: "/images/certificates/Direcho_Trabaho-Web-Development-With-React.webp",
    alt: "Direcho Trabaho Web Development With React Certificate",
    metadata: {
      title: "Direcho Trabaho Web Development With React",
      description:
        "Certificate for completing the web development course with React.",
      date: "2025-06-28",
      issuer: "Direcho Trabaho",
      tags: ["Web", "React", "Web Development", "Direcho Trabaho"],
      image:
        "/images/certificates/Direcho_Trabaho-Web-Development-With-React.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 6,
    src: "/images/certificates/One-Month-HTML-and-CSS-Fundamentals-(DA8E536A).webp",
    alt: "One Month HTML and CSS Fundamentals Certificate",
    metadata: {
      title: "One Month HTML and CSS Fundamentals",
      description:
        "Certificate for completing the HTML and CSS fundamentals course.",
      date: "2023-07-21",
      issuer: "One Month",
      tags: ["Web", "HTML", "CSS", "Fundamentals", "One Month"],
      image:
        "/images/certificates/One-Month-HTML-and-CSS-Fundamentals-(DA8E536A).webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 7,
    src: "/images/certificates/One-Month-Javascript-(2A4547EA).webp",
    alt: "One Month JavaScript Certificate",
    metadata: {
      title: "One Month JavaScript",
      description:
        "Certificate for completing the JavaScript fundamentals course.",
      date: "2023-02-27",
      issuer: "One Month",
      tags: ["JavaScript", "Fundamentals", "One Month"],
      image: "/images/certificates/One-Month-Javascript-(2A4547EA).webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 8,
    src: "/images/certificates/Hicap_Tesda_NCIII_Java_Programming_page-0001.webp",
    alt: "TESDA Programming (Java) NC III Certificate",
    metadata: {
      title: "Programming (Java) NC III",
      description:
        "TESDA National Certificate III in Java Programming, completed under the Training for Work Scholarship Program (TWSP).",
      date: "2025-11-29",
      issuer:
        "Technical Education and Skills Development Authority (TESDA)",
      tags: ["Java", "Programming", "TESDA", "NCIII"],
      image:
        "/images/certificates/Hicap_Tesda_NCIII_Java_Programming_page-0001.webp",
    },
    link: {
      href: "#",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  {
    id: 9,
    src: "/images/certificates/aws-cloud-quest-cloud-practitioner-training-badge.webp",
    alt: "AWS Cloud Quest Cloud Practitioner Training Badge",
    metadata: {
      title: "AWS Cloud Practitioner (Cloud Quest)",
      description: "AWS Cloud Quest Cloud Practitioner training badge.",
      date: "2025-12-07",
      issuer: "Amazon Web Services",
      tags: ["AWS", "Cloud", "Cloud Quest", "Cloud Practitioner"],
      image:
        "/images/certificates/aws-cloud-quest-cloud-practitioner-training-badge.webp",
    },
    link: {
      href: "https://www.credly.com/badges/713669d7-6115-4916-88c0-4fe38f28a964",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
];

export const FEATURED_CREDENTIAL_IDS: readonly number[] = [9, 8, 2];

export const ProjectsData: TProjectData[] = [
  {
    title: "TicketSupport",
    featured: true,
    status: "Production",
    isPrivateRepo: false,
    walkthroughAvailable: true,
    statusNote: "Personal Monorepo · Open Source",
    role: "Full-Stack Architect",
    tags: ["Next.js 16", "NestJS 12", "TypeScript", "PostgreSQL", "Redis"],
    context:
      "Built from firsthand corporate help-desk experience to replace messy shared inboxes with tracked support queues, automatic assignment, and business-hour SLAs.",
    description:
      "Separates a customer portal (/portal) and staff triage desk (/admin) in one TypeScript monorepo with live queue presence, coalesced email and Discord digests, and Asia/Manila SLA tracking.",
    images: [
      {
        src: "/images/projects/ticketsupport-01-dashboard.webp",
        alt: "TicketSupport IT Service Desk Queue dashboard showing live SLA metrics, CSAT score, team workload, and triage queue",
        caption:
          "IT Service Desk Queue: Live SLA metrics, workload balancing, and one-click ticket claiming",
      },
      {
        src: "/images/projects/ticketsupport-03-customer-portal.webp",
        alt: "TicketSupport Customer Support Portal with slide-over ticket progress drawer and knowledge base deflection",
        caption:
          "Customer Portal (/portal): Live article deflection, sealed attachments, and slide-over ticket tracker",
      },
      {
        src: "/images/projects/ticketsupport-02-email-preview.webp",
        alt: "TicketSupport Email Templates and Layout Customizer with Handlebars tokens and live desktop/mobile inbox preview",
        caption:
          "Email Layout Customizer: Handlebars variable tokens and live desktop/mobile preview",
      },
      {
        src: "/images/projects/ticketsupport-04-integrations.webp",
        alt: "TicketSupport Operational System Settings for Cloudflare Turnstile bot protection and outbound SMTP or SendGrid delivery",
        caption:
          "Operational Settings: Runtime Cloudflare Turnstile gate and dual SMTP / SendGrid v3 failover",
      },
      {
        src: "/images/projects/ticketsupport-05-login.webp",
        alt: "TicketSupport sign-in portal protected by Cloudflare Turnstile anti-bot verification",
        caption:
          "Authentication Portal: Sign-in and registration gated by Cloudflare Turnstile",
      },
    ],
    link: "https://github.com/Hakdoooooooooooog/ticket-support-v1",
    metadata: {
      imageSrc: "/images/projects/ticketsupport-01-dashboard.webp",
      imageAlt:
        "TicketSupport IT Service Desk Queue dashboard showing live SLA metrics, CSAT score, team workload, and triage queue",
      demoLink: "https://ticketsupport-helpdesk.vercel.app",
    },
  },
  {
    title: "Redbiomed",
    featured: true,
    status: "Offline",
    isPrivateRepo: true,
    walkthroughAvailable: false,
    statusNote: "GP Synergia Build · Frontpage Preview",
    role: "Full-Stack Developer",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS", "Terraform"],
    context:
      "Commercial B2B storefront and ordering platform built at GP Synergia for institutional peptide buyers across Southeast Asia.",
    description:
      "Pairs a Next.js storefront with modular NestJS services backed by Prisma, PostgreSQL, and Redis on AWS.",
    highlights: [
      "Cached product catalog queries in Redis on top of PostgreSQL and Prisma, keeping catalog reads under 120ms.",
      "Built multi-stage Docker images and self-hosted GitLab CE CI/CD pipelines, cutting deploy times from hours to under 10 minutes.",
      "Defined EC2, S3, and VPC environments in Terraform so staging and production infrastructure stay identical.",
    ],
    metadata: {
      imageSrc: "/images/projects/redbiomed-thumbnail.webp",
      imageAlt:
        "RED BioMed manufacturer and institutional partnerships landing page",
    },
  },
  {
    title: "E-CPLGT",
    featured: true,
    status: "Production",
    isPrivateRepo: false,
    walkthroughAvailable: false,
    statusNote: "City Public Library of General Trias",
    role: "Frontend & Deployment",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    context:
      "Online public library catalog built during my internship with the City Government of General Trias so residents and students can search available titles from home.",
    description:
      "Fast book search and category filtering built with Next.js, TypeScript, and Tailwind CSS, deployed live on Netlify.",
    link: "https://github.com/Hakdoooooooooooog/e-library",
    metadata: {
      imageSrc: "/images/projects/ecplgt-thumbnail.webp",
      imageAlt:
        "E-CPLGT public library web catalog homepage showing book search and municipal library sections",
      demoLink: "https://e-cplgt.netlify.app/",
    },
  },
  {
    title: "TOPCIT LCMS",
    featured: true,
    status: "Completed",
    isPrivateRepo: false,
    walkthroughAvailable: false,
    statusNote: "Cavite State University ICT Dept",
    role: "Full-Stack Developer",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    context:
      "Exam-prep and learning platform built for Cavite State University's ICT department to run standardized TOPCIT practice assessments.",
    description:
      "Decoupled React and Node/Express platform for study modules, timed mock exams, automated scoring, and AWS S3 media storage.",
    link: "https://github.com/Hakdoooooooooooog/lcms-topcit-app",
    metadata: {
      imageSrc: "/images/projects/topcit-thumbnail.webp",
      imageAlt:
        "TOPCIT LCMS student dashboard displaying study modules, exam readiness, and practice quizzes",
      serverLink: "https://github.com/Hakdoooooooooooog/topcit-lcms-app-server",
    },
  },
  {
    title: "Event Management System API",
    tags: ["Node.js", "Express", "Prisma", "PostgreSQL"],
    description:
      "REST API for event scheduling and attendee registration using database transactions to prevent double-bookings.",
    link: "https://github.com/Hakdoooooooooooog/Event-management-system-server",
  },
  {
    title: "IoT RFID Warehouse Tracking (Prototype)",
    tags: ["Python", "Raspberry Pi 5", "UHF RFID", "PostgreSQL"],
    description:
      "Raspberry Pi 5 and Python terminal prototype for Redbiomed that scans UHF RFID tags to log warehouse inventory movements.",
  },
  {
    title: "Media Utilities",
    tags: ["Python", "Tkinter", "FFmpeg", "ONNX Runtime"],
    description:
      "Offline Windows desktop app for target-size video compression, local AI background removal, and PDF/DOCX editing.",
    link: "https://github.com/Hakdoooooooooooog/media-utilities",
    metadata: {
      imageSrc: "/images/projects/media-utilities-thumbnail.webp",
      imageAlt:
        "Media Utilities offline desktop app preview showing video compression, AI background removal, and PDF/DOCX tools",
      releaseLink:
        "https://github.com/Hakdoooooooooooog/media-utilities/releases/tag/v1.2.1",
      releaseLabel: "Release v1.2.1",
    },
  },
];

export const experiencesData: TExperienceData[] = [
  {
    workInfo: {
      title: "Junior Full Stack Developer",
      subtitle: "GP Synergia Technologies Corp. / Kubernlabs Inc.",
      location: "Cavite, Philippines",
      startDate: "Dec 2025",
      endDate: "Jun 2026",
      logo: {
        src: "/logos/gp-synergia.png",
        monogram: "GP",
        tone: "corporate",
      },
    },
    additionalInfo: {
      bullets: [
        "Engineered the Redbiomed B2B platform and its AWS/Terraform infrastructure (see Selected Work above).",
        "Customized and maintained a self-hosted ERPNext system supporting daily operations, payroll, and inventory workflows.",
        "Introduced AI-assisted code review and test-generation workflows (Claude Code & MCP) to speed up team delivery.",
      ],
      skills: ["NestJS", "Next.js", "TypeScript", "ERPNext", "Terraform"],
    },
  },
  {
    workInfo: {
      title: "IT Help Desk & End User Support",
      subtitle: "GP Synergia Technologies Corp. / Kubernlabs Inc.",
      location: "Cavite, Philippines",
      startDate: "Nov 2025",
      endDate: "Dec 2025",
      logo: {
        src: "/logos/gp-synergia.png",
        monogram: "GP",
        tone: "corporate",
      },
    },
    additionalInfo: {
      bullets: [
        "Managed Microsoft Entra ID access policies and role permissions for 50+ employees.",
        "Redesigned internal ticket routing rules, cutting average incident turnaround time by 30%.",
        "Handled Level 1/2 hardware, network, and workstation rollouts with a 98% first-week resolution rate.",
      ],
      skills: [
        "Microsoft Entra ID",
        "RBAC",
        "Ticketing Pipelines",
        "Hardware Diagnostics",
      ],
    },
  },
  {
    workInfo: {
      title: "IT Support Intern",
      subtitle: "City Government of General Trias (ICT E-Library)",
      location: "General Trias, Cavite",
      startDate: "Mar 2025",
      endDate: "Jun 2025",
      logo: {
        src: "/logos/general-trias.png",
        monogram: "GT",
        tone: "civic",
      },
    },
    additionalInfo: {
      bullets: [
        "Launched and maintained the E-CPLGT public library web catalog (see Selected Work above).",
        "Audited 100+ municipal hardware assets and resolved daily workstation and network issues across city offices.",
      ],
      skills: [
        "Next.js",
        "Network Administration",
        "Hardware Diagnostics",
        "Asset Auditing",
      ],
      project: {
        projectOutputLink: "https://e-cplgt.netlify.app/",
      },
    },
  },
];
