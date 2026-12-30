export interface Project {
  tag: string;
  title: string;
  description: string;
  points: string[];
  stack: string[];
  github: string;
  /** Optional image. Put files in /public and use e.g. "/molita.png" */
  image?: string;
  visual: "gradient" | "clothes" | "coffee";
}

export const profile = {
  name: "Phat Vannet",
  role: "Full-stack web developer",
  status: "Open to junior frontend / web development roles",
  intro:
    "Computer Science graduate who turns ideas into clean, responsive interfaces — and wires them to real back ends.",
  about: [
    "I am a web developer who loves building clean, responsive sites. I am always trying new tools, frameworks and techniques.",
    "I am early in my career and building real projects to sharpen React, TypeScript and full-stack skills.",
  ],
  email: "phatvannet07@gmail.com",
  phone: "(+855) 714-395-339",
  github: "https://github.com/Vannet-ach",
  githubLabel: "github.com/Vannet-ach",
  location: "Phnom Penh, Cambodia",
};

export const skills: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "C#", "ASP.NET Core", "Prisma", "PostgreSQL", "JWT auth"],
  Tools: ["Git & GitHub", "Vite", "REST APIs", "Responsive design"],
};

export const projects: Project[] = [
  {
    tag: "Full-stack",
    title: "E-Learning Platform",
    description: "Course and lesson management with separate admin and student experiences.",
    points: [
      "JWT auth with ADMIN / USER role-based routes",
      "Courses, lessons, video uploads, quizzes and progress tracking",
      "REST API with Prisma + PostgreSQL",
    ],
    stack: ["React", "TypeScript", "Tailwind", "Express", "Prisma", "PostgreSQL"],
    github: "https://github.com/Vannet-ach/E-Learning",
    visual: "gradient",
  },
  {
    tag: "Back-end · ASP.NET Core",
    title: "Campus Management API",
    description: "A REST API for a campus mobile app: students, staff, courses, enrollments, attendance, grades and schedules.",
    points: [
      "JWT auth with admin / staff role-based access",
      "CRUD endpoints with DTOs and error-handling middleware",
      "Entity Framework Core + PostgreSQL",
    ],
    stack: ["ASP.NET Core", "C#", "EF Core", "PostgreSQL", "JWT"],
    github: "https://github.com/Vannet-ach/Mobile-API",
    visual: "gradient",
  },
  {
    tag: "Storefront · React",
    title: "Molita Clothes",
    description: "A small clothing shop with category filters, sizes, a working cart and light/dark themes.",
    points: ["ProductCard, Cart and App React components", "Add to cart by size with quantity controls"],
    stack: ["React", "Tailwind", "CSS"],
    github: "https://github.com/Vannet-ach/Molita-Clothes",
    visual: "clothes",
  },
  {
    tag: "Café site · Vanilla JS",
    title: "Molita Coffee",
    description: "A coffee shop site with an interactive build-your-cup experience.",
    points: ["Responsive menu and café landing page", "Built with plain HTML, CSS and JavaScript"],
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Vannet-ach/Molita-Coffee",
    visual: "coffee",
  },
];

export const education = {
  years: "2021 — 2024",
  school: "Royal University of Phnom Penh",
  degree: "Bachelor Computer Science",
  text: "Three years covering software development, web technologies and modern programming practices.",
};
