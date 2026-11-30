import type { Experience, Profile, Project } from "@/types";

export const profile: Profile = {
  name: "Khizar Amin",
  role: "Full Stack JavaScript Developer",
  focus: "MERN & Next.js",
  location: "Lahore, Pakistan",
  email: "khizarkhan8585@gmail.com",
  phone: "+92 308 632 1448",
  github: "https://github.com/khizaramin403",
  summary:
    "Results-driven Full Stack JavaScript Developer with 1 year and 6 months of hands-on experience building and shipping production-grade web applications using the MERN stack and Next.js.",
};

export const experience: Experience[] = [
  {
    role: "Frontend & MERN Stack Developer",
    company: "Abinos Innovative Solutions",
    period: "Apr 2026 – Sep 2026",
    points: [
      "Built a Laboratory Management System using React.js, Ant Design, Node.js, Express.js, and MongoDB, including a Super Admin role.",
      "Developed and integrated REST APIs on the backend and connected them to the frontend using Axios, with CRUD operations through Mongoose.",
      "Developed responsive websites using React.js and Tailwind CSS that work consistently across all screen sizes.",
      "Worked as a QA analyst performing website testing and API testing with Postman to find and report issues before release.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Syntax Software House",
    period: "Oct 2024 – Oct 2025",
    location: "Bahawalpur, Pakistan",
    points: [
      "Developed and maintained responsive web interfaces for client projects using React.js, Tailwind CSS, and Bootstrap, reducing UI-related bug reports by consistently applying cross-browser testing.",
      "Collaborated with backend teams to integrate RESTful APIs, enabling seamless data flow across multi-page applications.",
      "Accelerated delivery timelines by reusing modular React components across multiple projects.",
      "Expanded role to full-stack contributions by building Express.js/MongoDB backends and connecting them to frontend clients via Mongoose and REST endpoints.",
      "Adopted Next.js for server-side rendering projects, improving initial page load performance and SEO outcomes.",
      "Managed version control workflows using Git and GitHub; deployed applications via Vercel and Netlify.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Laboratory Management System",
    stack: ["React.js", "Ant Design", "Node.js", "Express.js", "MongoDB"],
    description: [
      "Built a laboratory management system with a React.js frontend and reusable Ant Design components.",
      "Developed REST APIs using Node.js, Express.js, and Mongoose with CRUD operations on MongoDB.",
      "Included a Super Admin role and deployed on Vercel.",
    ],
    image: "/images/projects/lab-management.webp",
    type: "featured",
  },
  {
    title: "Dos Bros Auto Detailing",
    url: "https://dosbrosdetailingmn.com/",
    stack: ["React", "Astro", "Tailwind CSS", "Ant Design"],
    description: [
      "Multi-page business website with pixel-perfect design and full responsiveness.",
      "Implemented on-page and technical SEO.",
    ],
    image: "/images/projects/dosbros.webp",
    type: "live",
  },
  {
    title: "Flicc Website",
    url: "https://flicc.vercel.app/",
    stack: ["React.js", "Tailwind CSS"],
    description: [
      "Multi-page React.js application with a polished, pixel-perfect UI.",
      "Reusable component architecture with Vercel continuous deployment.",
    ],
    image: "/images/projects/flicc.webp",
    type: "live",
  },
  {
    title: "Physical AI Landing Page",
    url: "https://khizaramin403.github.io/PhysicalAI/",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    description: [
      "Figma-style design translated into a responsive landing page.",
      "Smooth interactive sections and animations with vanilla JavaScript.",
    ],
    image: "/images/projects/physical-ai.webp",
    type: "live",
  },
  {
    title: "Personal Portfolio",
    url: "https://khizaramin403.github.io/portfolio/",
    stack: ["HTML5", "CSS3", "jQuery", "Bootstrap"],
    description: [
      "Multi-section portfolio featuring glassmorphism UI effects.",
      "Fluid responsive layout with interactive elements.",
    ],
    image: "/images/projects/portfolio.webp",
    type: "live",
  },
];

export const skills: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Astro.js", "Axios", "jQuery"],
  Backend: ["Node.js", "Express.js", "REST API Design", "CRUD Operations"],
  Database: ["MongoDB", "Mongoose ODM"],
  "UI Frameworks": ["Tailwind CSS", "Bootstrap", "Ant Design"],
  "DevOps & Tools": ["Git", "GitHub", "Vercel", "Netlify", "Postman"],
  "Core Concepts": [
    "Responsive Web Design",
    "Cross-Browser Compatibility",
    "API Integration",
    "MVC Pattern",
    "Debugging",
  ],
};