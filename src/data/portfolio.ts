import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  profile: {
    name: "Tushar Walzade",
    title: "Sr. Software Engineer (Frontend-Focused)",
    location: "Pune, MH, India · Open to Hybrid / Remote",
    phone: "(+91) 9970806004",
    email: "tusharwalzade216@gmail.com",
    summary:
      "Frontend-focused Senior Software Engineer with 10+ years of experience building scalable, multi-tenant web applications using React, Next.js, TypeScript, and modern CSS/SCSS. Experienced in RBAC-driven enterprise platforms, reusable UI components, and Agile delivery, with strong full-stack awareness (Node.js, Spring Boot) and AI-assisted development workflows (Cursor, Claude, Gemini).",
    socials: [
      { label: "LinkedIn", url: "https://in.linkedin.com/in/tusharwalzade216" },
      { label: "GitHub", url: "https://github.com/tusharwalzade216" },
      {
        label: "Stack Overflow",
        url: "https://stackoverflow.com/users/5729813/tushar-walzade",
      },
    ],
    highlights: [
      { value: "10+", label: "Years Experience" },
      { value: "15% → ~60%", label: "RTL Test Coverage" },
      { value: "75%", label: "ETL Time Saved" },
    ],
  },
  experience: [
    {
      role: "Sr. Software Engineer",
      company: "Personatech",
      period: "Feb 2023 – Dec 2026",
      bullets: [
        "Built and maintained frontend modules for an Event Technology platform using React, TypeScript, TanStack Query (React Query), Formik, and Spring Boot in Agile sprints, leveraging Cursor, Claude, and Gemini for faster prototyping and refactoring.",
        "Built and launched Personatech's live public-facing website from stealth mode using Next.js, Tailwind CSS, and Framer Motion.",
        "Increased frontend unit test coverage from 15% to ~60% using React Testing Library (RTL), built Storybook stories for all reusable UI components, and resolved SonarQube findings across both FE and BE, improving overall code quality, security, and maintainability.",
      ],
    },
    {
      role: "Sr. Software Engineer",
      company: "Innova Solutions",
      period: "Apr 2021 – Feb 2023",
      bullets: [
        "Developed interactive React.js UI features and pipeline visualization workflows for a healthcare-domain product, integrating with Node.js APIs in Agile sprints.",
      ],
    },
    {
      role: "Software Engineer",
      company: "TekWissen - MasterCard",
      period: "Mar 2019 – Mar 2021",
      bullets: [
        "Developed AngularJS frontends for four multi-tenant card-domain portals — Branch, CSR, Corporate, and a Product Configurator — supporting strict compliance.",
      ],
    },
    {
      role: "Software Programmer",
      company: "Sakon",
      period: "May 2017 – Mar 2019",
      bullets: [
        "Reduced time to execute ETL mappers by 75% by automating manual procedures across teams.",
        "Implemented Contract Translator using Microsoft APIs to translate documents between languages.",
        "Designed an address normalizer utility using HERE APIs.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Sanmol Software Solutions Pvt. Ltd.",
      period: "Jun 2016 – Apr 2017",
      bullets: [
        "Promoted to Full-Stack Software Engineer in June 2016; handled ~3 projects end-to-end across web and hybrid stacks.",
      ],
    },
    {
      role: "Software Engineer, Intern",
      company: "Sanmol Software Solutions Pvt. Ltd.",
      period: "Dec 2015 – Jun 2016",
      bullets: [
        "Worked on live projects including requirement gathering and development.",
      ],
    },
  ],
  skills: {
    "Primary Frontend & Core": [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "TanStack Query (React Query)",
      "Formik",
      "Tailwind CSS",
      "HTML",
      "SCSS",
      "Framer Motion",
      "Storybook",
      "React Testing Library (RTL)",
      "SonarQube",
    ],
    "AI-Assisted Workflows": ["Cursor", "Claude", "Gemini"],
    "Prior / Full-Stack": [
      "Angular",
      "AngularJS",
      "Bootstrap",
      "jQuery",
      "Node.js",
      "Spring Boot",
      "MySQL",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  projects: [
    {
      name: "Phoenix",
      year: "2023–2026",
      category: "React/Next.js",
      summary:
        "A multi-app, RBAC-based platform providing Console, Registration & MyExperience portals to power Event Technology.",
      stack: ["React", "TypeScript", "TanStack Query", "Formik", "RTL", "Spring Boot"],
    },
    {
      name: "XPlay",
      year: "2022",
      category: "React/Next.js",
      summary:
        "A learning project built to understand the architecture of a streaming platform with watch parties.",
      stack: ["React.js", "Jest", "Node.js", "Express", "MongoDB"],
    },
    {
      name: "Data Advocate",
      year: "2021",
      category: "React/Next.js",
      summary:
        "Unified interface for creating and executing data pipelines, configuring operators, and visualizing workflows in a graph.",
      stack: ["React.js", "Node.js", "Airflow", "Python", "AWS"],
    },
    {
      name: "Consumer & Corporate Portals",
      year: "2019",
      category: "Enterprise",
      summary:
        "Multi-tenant card-domain application for Branch, CSR, Corporate, and Admin users supporting strict regional compliance.",
      stack: ["AngularJS", "Scala", "Play", "Oracle"],
    },
    {
      name: "Product Configurator",
      year: "2019",
      category: "Enterprise",
      summary:
        "Configurator portal enabling multi-tenancy across site-wise assets, privileges, languages, and SSO.",
      stack: ["AngularJS", "Scala", "Play", "Oracle"],
    },
    {
      name: "SQL-CSV Uploader",
      year: "2018",
      category: "Automation",
      summary:
        "Scheduled Windows utility extracting SQL outputs to CSV, uploading via FTP, and sending email acknowledgements.",
      stack: ["PowerShell", "WinSCP"],
    },
    {
      name: "Portal Mappers",
      year: "2018",
      category: "Enterprise",
      summary:
        "RBAC portal extracting invoice summaries from PDFs into readable formats with interactive D3.js charting.",
      stack: ["Angular", "Jasmine", "PapaParse", "D3.js", "Play", "PDFBox"],
    },
    {
      name: "Contract Translator",
      year: "2017",
      category: "Automation",
      summary:
        "Document translation utility extracting OCR/PDF content and translating via Bing APIs.",
      stack: ["Angular", "Jasmine", "Play", "ABBYY Cloud OCR"],
    },
    {
      name: "Majhe Manmad",
      year: "2017",
      category: "Mobile",
      summary:
        "Informative hybrid app for Manmad & Nandgaon covering civic contacts, schools, transport, and hospitals.",
      stack: ["Ionic", "Angular", "TypeScript", "MySQL"],
    },
    {
      name: "A Beauty App",
      year: "2016",
      category: "Mobile",
      summary:
        "Cross-platform mobile app for exploring and booking salon and beauty parlor services.",
      stack: ["Ionic", "AngularJS", "PostgreSQL"],
    },
  ],
  education: [
    {
      institution: "Pesto",
      degree: "Engineering Fellow",
      period: "Jun 2022 – Dec 2022",
      details:
        "Developed a project from scratch starting from PRD, HLD, Wireframes, FE, BE, Deployment, and Logging.",
    },
    {
      institution: "University of Pune",
      degree: "M.Sc. in Scientific Computing",
      period: "Jun 2014 – Jun 2016",
      details: "Grade: B",
    },
    {
      institution: "Sangamner College, Sangamner",
      degree: "B.Sc. in Computer Science",
      period: "Jun 2011 – Jun 2014",
      details: "First Class",
    },
  ],
  awards: [
    "Extra Mile Award — Sakon, Dec 2017",
    "Employee of the Month — Sanmol Soft. Pvt. Ltd., Nov 2016",
  ],
};
