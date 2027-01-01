import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  profile: {
    name: "Tushar Walzade",
    title: "Senior Software Engineer (Frontend-Focused)",
    location: "Pune, MH, India · Open to Hybrid / Remote",
    email: "tusharwalzade216@gmail.com",
    phone: "(+91) 9970806004",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/tusharwalzade216",
      },
      {
        label: "LinkedIn",
        url: "https://in.linkedin.com/in/tusharwalzade216",
      },
    ],
    summary:
      "Frontend-focused Senior Software Engineer with 10+ years of experience building scalable, multi-tenant web applications with React.js, Next.js, TypeScript, and modern CSS/SCSS. Proven track record in RBAC-driven enterprise platforms, reusable UI component libraries (Storybook), automated testing (React Testing Library), and Agile delivery—backed by full-stack awareness (Node.js, Spring Boot) and AI-assisted development workflows (Cursor, Claude, Gemini).",
    highlights: [
      {
        value: "10+ yrs",
        label: "Frontend-Focused Engineering",
      },
      {
        value: "25–30+",
        label: "Active Global Events (Phoenix)",
      },
      {
        value: "60+",
        label: "Storybook UI Components",
      },
    ],
  },

  skills: [
    {
      category: "Primary Frontend",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "TanStack Query (React Query)",
        "Formik",
        "Tailwind CSS",
        "HTML5",
        "SCSS",
        "Framer Motion",
      ],
    },
    {
      category: "Quality & Tooling",
      items: [
        "Storybook",
        "React Testing Library (RTL)",
        "Jest",
        "Jasmine",
        "SonarQube",
        "Git",
        "Agile / Scrum",
      ],
    },
    {
      category: "AI-Assisted Workflows",
      items: ["Cursor", "Claude", "Gemini"],
    },
    {
      category: "Prior / Full-Stack",
      items: [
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
  ],

  experience: [
    {
      role: "Sr. Software Engineer",
      company: "Personatech",
      period: "Feb 2023 – Dec 2026",
      bullets: [
        "Architected and maintained frontend modules for Phoenix, a multi-app RBAC-driven Event Technology platform (Console, Registration, and MyExperience portals) supporting 25–30+ active global events, using React.js, TypeScript, TanStack Query (React Query), Formik, and Spring Boot.",
        "Built and launched Personatech’s live public-facing website from stealth mode using Next.js, Tailwind CSS, and Framer Motion, replacing legacy WordPress tooling (paid business plan and third-party extensions) and eliminating recurring annual licensing costs.",
        "Increased frontend unit test coverage from 15% to ~60% using React Testing Library (RTL) and authored Storybook stories for 60+ reusable UI components to streamline development, QA, and documentation.",
        "Resolved SonarQube static analysis findings across both frontend and backend repositories, improving code quality, security posture, and long-term maintainability.",
        "Leveraged Cursor, Claude, and Gemini in daily workflows to accelerate prototyping, refactoring, and cross-stack delivery without compromising review standards.",
      ],
      tags: [
        "React.js",
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "Formik",
        "Storybook",
        "RTL",
        "SonarQube",
        "Spring Boot",
      ],
    },
    {
      role: "Sr. Software Engineer",
      company: "Innova Solutions",
      period: "Apr 2021 – Feb 2023",
      bullets: [
        "Developed interactive React.js UI features and graph-based data pipeline visualization workflows for Data Advocate, integrating seamlessly with Node.js APIs in Agile sprints.",
        "Enabled technical users to create, configure, and execute operator pipelines with reusable frontend components and clear execution state feedback.",
      ],
      tags: ["React.js", "Node.js", "Airflow", "Python", "AWS"],
    },
    {
      role: "Software Engineer",
      company: "TekWissen (Client: MasterCard)",
      period: "Mar 2019 – Mar 2021",
      bullets: [
        "Built AngularJS frontends for four multi-tenant card-domain portals—Branch, CSR, Corporate, and Admin—supporting card lifecycle operations, token services, and strict regional compliance.",
        "Developed the Product Configurator portal managing multi-tenant site assets, role privileges, localization, and SSO across client websites.",
      ],
      tags: ["AngularJS", "Scala", "Play", "Oracle"],
    },
    {
      role: "Software Programmer",
      company: "Sakon",
      period: "May 2017 – Mar 2019",
      bullets: [
        "Automated manual ETL mapper workflows across teams, reducing execution time by 75%.",
        "Implemented the Contract Translator utility using Microsoft Bing APIs and ABBYY Cloud OCR to translate documents into target languages.",
        "Designed an address normalizer utility using HERE APIs.",
      ],
      tags: ["Angular", "Jasmine", "D3.js", "Play", "PDFBox"],
    },
    {
      role: "Software Engineer (Intern → Full-Stack)",
      company: "Sanmol Soft. Pvt. Ltd.",
      period: "Dec 2015 – Apr 2017",
      bullets: [
        "Promoted to Full-Stack Software Engineer in June 2016; delivered ~3 web and hybrid mobile projects end-to-end from requirement gathering through deployment.",
      ],
      tags: ["Angular", "AngularJS", "Ionic", "TypeScript", "PostgreSQL"],
    },
  ],

  projects: [
    {
      title: "Phoenix",
      year: "2023–2026",
      category: "Enterprise",
      stack: [
        "React.js",
        "TypeScript",
        "TanStack Query (React Query)",
        "Formik",
        "Storybook",
        "RTL",
        "Spring Boot",
      ],
      description:
        "Multi-app, RBAC-based platform powering Event Technology across Console, Registration, and MyExperience portals supporting 25–30+ active global events.",
    },
    {
      title: "Data Advocate",
      year: "2021",
      category: "Data Visualization",
      stack: ["React.js", "Node.js", "Airflow", "Python", "AWS"],
      description:
        "Unified interface enabling technical users to build, configure, execute, and visually graph data operator pipelines.",
    },
    {
      title: "Consumer & Corporate Portals + Product Configurator",
      year: "2019",
      category: "Multi-Tenant",
      stack: ["AngularJS", "Scala", "Play", "Oracle"],
      description:
        "Multi-tenant card-domain portals and configurator supporting Branch, CSR, Corporate, and Admin roles, SSO, localization, and strict regional compliance.",
    },
    {
      title: "Portal Mappers",
      year: "2018",
      category: "Enterprise",
      stack: ["Angular", "Jasmine", "PapaParse", "D3.js", "Play", "PDFBox"],
      description:
        "RBAC portal extracting invoice summaries from PDFs into readable formats with interactive D3.js charting reports.",
    },
  ],

  education: [
    {
      degree: "Engineering Fellow",
      institution: "Pesto",
      period: "Jun 2022 – Dec 2022",
      details:
        "Built an end-to-end project from PRD, HLD, and wireframes through frontend, backend, deployment, and logging.",
    },
    {
      degree: "M.Sc. in Scientific Computing",
      institution: "University of Pune",
      period: "Jun 2014 – Jun 2016",
      details: "Grade: B",
    },
    {
      degree: "B.Sc. in Computer Science",
      institution: "Sangamner College (University of Pune)",
      period: "Jun 2011 – Jun 2014",
      details: "First Class",
    },
  ],

  awards: [
    {
      title: "Extra Mile Award",
      organization: "Sakon",
      date: "Dec 2017",
    },
    {
      title: "Employee of the Month",
      organization: "Sanmol Soft. Pvt. Ltd.",
      date: "Nov 2016",
    },
  ],
};
