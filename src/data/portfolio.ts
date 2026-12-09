export const portfolio = {
  name: "Kumkum Soni",
  role: "Software Developer",
  tagline: "Software Engineer / Full-Stack Developer",
  email: "sonikumkum18@gmail.com",
  phone: "+91-9369415551",
  location: "Delhi, India",
  links: {
    linkedin: "https://www.linkedin.com/in/kumkum-soni-9989b4214/",
    github: "https://github.com/sonikumkum",
  },
  summary:
    "MCA graduate (2026) and SDE Trainee with hands-on experience in frontend and backend development. Skilled in React.js, TypeScript, JavaScript, Node.js, Express.js, and SQL. Currently contributing to an enterprise application using React.js, TypeScript, and Vite, with exposure to backend modules, REST APIs, API testing, and database operations.",
  education: [
    {
      institution: "Chandigarh University",
      location: "Chandigarh",
      degree: "Master of Computer Applications (MCA)",
      period: "2024 – 2026",
      detail: "CGPA: 7.55",
    },
  ],
  certifications: [
    {
      name: "Microsoft Azure Essentials Professional Certificate",
      issuer: "Microsoft & LinkedIn",
      url: "https://drive.google.com/file/d/1i1om7Rt4ifU7nIIoSiXeW5H5x6Mq6DBl/view?usp=sharing",
    },
    {
      name: "Skyscanner Software Engineering Job Simulation",
      issuer: "Forage",
      url: "https://drive.google.com/file/d/17V2SgrFKMDYV0o1N2WaJlnBKIFrIyy4Z/view?usp=sharing",
    },
    {
      name: "HackerRank Software Engineer (Intern) Skills Certification",
      issuer: "HackerRank",
      url: "https://drive.google.com/file/d/1Qsuh-TFuTTmlJAOdjiaAkoup0rwd5axl/view?usp=sharing",
    },
  ],
  skillGroups: [
    {
      category: "Frontend",
      icon: "panels",
      skills: [
        "React.js",
        "React Hooks",
        "State Management",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "React Router",
        "Recharts",
        "Responsive Web Design",
      ],
    },
    {
      category: "Backend",
      icon: "code",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "CRUD Operations",
        "MVC Architecture",
        "Python",
      ],
    },
    {
      category: "Databases",
      icon: "database",
      skills: ["SQL", "MySQL", "TiDB Cloud", "Snowflake", "DBeaver", "MySQL Workbench"],
    },
    {
      category: "Tools & Testing",
      icon: "flask",
      skills: [
        "Postman",
        "Swagger (OpenAPI)",
        "API Integration",
        "API Testing",
        "Git",
        "GitHub",
        "VS Code",
        "Vite",
        "Chrome DevTools",
        "Linux",
      ],
    },
  ],
  projects: [
    {
      title: "PestCare",
      period: "September 2026",
      description:
        "Responsive service-booking platform with user registration and authentication, service discovery, appointment booking, protected routes, form validation, and booking cancellation workflows.",
      stack: ["React.js", "JavaScript", "Tailwind CSS", "React Router", "LocalStorage"],
      github: "https://github.com/sonikumkum/Pest-Control-Service-Management",
      demo: "https://pest-control-service-management-git-main-pest-care.vercel.app/",
    },
    {
      title: "TaskFlow – To-Do List",
      period: "September 2026",
      description:
        "Full-stack task manager with a responsive dashboard and persistent TiDB Cloud storage. Includes task search, status filtering, completion, and deletion.",
      stack: ["React.js", "TypeScript", "Node.js", "Express.js", "MySQL", "TiDB Cloud"],
      github: "https://github.com/sonikumkum/Todo-List-Project",
      demo: "https://todogui.vercel.app/",
    },
    {
      title: "Employee Management System",
      period: "July 2026",
      description:
        "Role-based HR application for managing employee profiles, departments, attendance, and leave, with search, filtering, sorting, form validation, and KPI dashboards.",
      stack: ["React.js", "JavaScript", "Bootstrap", "Recharts"],
      github: "https://github.com/sonikumkum/Employee-Management-System",
    },
    {
      title: "Blog Management System",
      period: "April 2026",
      description:
        "Blog application for creating, editing, viewing, and managing content, with search, category filtering, author profiles, comments, and dynamic routing.",
      stack: ["React.js", "JavaScript", "Bootstrap", "React Router"],
      github: "https://github.com/sonikumkum/Blog-Management-System",
    },
  ],
  experience: [
    {
      company: "NobleStack Private Limited",
      role: "SDE Trainee (Industrial Training)",
      period: "July 2026 – Present",
      location: "Chandigarh, India (Remote)",
      summary:
        "Contributing to OBD3, an enterprise business communication and campaign management platform.",
      responsibilities: [
        "Developing frontend and backend modules across Users, Dialers, Campaigns, TTS Studio, and IVR Designer.",
        "Enhancing modular frontend architecture and reusable components; debugging UI and delivering module-level improvements.",
        "Contributing to backend modules, REST APIs, and database operations.",
        "Using DBeaver to execute SQL queries, inspect tables, and verify database records.",
        "Testing APIs with Postman and Swagger (OpenAPI), validating request parameters, response data, and HTTP status codes.",
      ],
      stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "SQL", "DBeaver", "Postman", "Swagger"],
    },
    {
      company: "Accrivo Financial & Compliance",
      role: "Data Analyst Intern",
      period: "May 2026 – June 2026",
      location: "Ghaziabad, Uttar Pradesh (Hybrid)",
      summary:
        "Supported business and financial reporting through data preparation, dashboards, and analysis.",
      responsibilities: [
        "Wrote MySQL queries and Python (Pandas) scripts to extract, clean, and validate datasets for accurate reporting.",
        "Built KPI dashboards and reports in Power BI and Excel to track business metrics and support decision-making.",
        "Collaborated on day-to-day tasks and presented findings to the reporting manager.",
      ],
      stack: ["MySQL", "SQL", "Python", "Pandas", "Power BI", "Excel"],
    },
  ],
} as const;
