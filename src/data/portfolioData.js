// ============================================================
// Portfolio Data — Niraj Nitin Kadam
// Central data file — edit this file to update all sections
// ============================================================

export const personalInfo = {
  name: "Niraj Nitin Kadam",
  firstName: "Niraj",
  tagline: "Frontend Developer",
  location: "Kolhapur, Maharashtra",
  email: "niraj123kadam@gmail.com",
  phone: "+91 8010754100",
  github: "https://github.com/Nirajnnk",
  linkedin: "https://www.linkedin.com/in/niraj-kadam1150/",
  resumeUrl: "/resume.pdf",
  summary:
    "I’m a fresher developer who enjoys turning ideas into real web experiences. I work with React, JavaScript, Java, and Spring Boot, and I care about building interfaces that feel clean, useful, and thoughtful. I’m currently looking for a place where I can learn quickly, contribute with honesty, and grow into a strong frontend engineer.",
};

export const typingRoles = [
  "Frontend Developer",
  "React Developer",
  "Java Full Stack Learner",
  "Problem Solver",
  "Open to Work",
];

export const aboutStats = [
  { label: "CGPA", value: "7.8", iconKey: "GraduationCap" },
  { label: "Projects", value: "4+", iconKey: "Rocket" },
  { label: "Internships", value: "3", iconKey: "Briefcase" },
  { label: "Certifications", value: "6+", iconKey: "Award" },
];

export const languages = ["English", "Hindi", "Marathi"];

export const floatingIcons = [
  { name: "HTML", color: "#111111" },
  { name: "CSS", color: "#111111" },
  { name: "JS", color: "#111111" },
  { name: "React", color: "#111111" },
  { name: "Tailwind", color: "#111111" },
  { name: "Git", color: "#111111" },
  { name: "Spring", color: "#111111" },
  { name: "Docker", color: "#111111" },
];

// ============================================================
// Skills
// ============================================================
export const skillCategories = [
  {
    category: "Frontend",
    iconKey: "Code",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "React JS", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 90 },
    ],
  },
  {
    category: "Backend",
    iconKey: "Server",
    skills: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 40 },
      { name: "Spring Security", level: 30 },
      { name: "REST APIs", level: 90 },
      { name: "JWT", level: 30 },
    ],
  },
  {
    category: "Database",
    iconKey: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "SQL", level: 90 },
    ],
  },
  {
    category: "Tools",
    iconKey: "Wrench",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 88 },
      { name: "Docker", level: 75 },
      { name: "Maven", level: 80 },
      { name: "VS Code", level: 95 },
      { name: "IntelliJ", level: 85 },
    ],
  },
];

// ============================================================
// Experience
// ============================================================
export const experiences = [
  {
    id: 1,
    role: "Freelance Java Developer",
    company: "Zaalima Pvt Company",
    type: "Freelance",
    period: "2024 - Present",
    description:
      "Developed custom Java-based backend solutions for clients. Built RESTful APIs, integrated databases, and delivered scalable application architecture tailored to business requirements.",
    skills: ["Java", "Spring Boot", "REST APIs", "MySQL"],
    color: "#111111",
  },
  {
    id: 2,
    role: "Java Fullstack Intern",
    company: "Nexanova Protech",
    type: "Internship",
    period: "2023 - 2024",
    description:
      "Worked on full-stack web applications using Spring Boot for backend and React for frontend. Gained experience in microservices architecture, API development, JWT authentication, and Docker containerization.",
    skills: ["Java", "Spring Boot", "React", "Docker", "JWT"],
    color: "#111111",
  },
  {
    id: 3,
    role: "AICTE Java Internship",
    company: "AICTE",
    type: "Government Internship",
    period: "2023",
    description:
      "Completed an intensive Java-focused internship under AICTE, covering core Java concepts, object-oriented programming, data structures, and enterprise application development.",
    skills: ["Java", "OOP", "Data Structures", "Enterprise Java"],
    color: "#111111",
  },
];

// ============================================================
// Projects
// ============================================================
export const projects = [
  {
    id: 1,
    title: "Secure Digital Banking & Trading System",
    category: "Fullstack",
    description:
      "A secure digital banking and trading platform with authentication, transaction history, portfolio tracking, and account management.",
    tech: ["Java", "Spring Boot", "React", "JWT", "PostgreSQL"],
    github: "https://github.com/Nirajnnk/Secure-Digital-Banking-Trading-Core-System.git",
    demo: "#",
    iconKey: "Landmark",
  },
  {
    id: 2,
    title: "Farmer Labour & Equipment Management",
    category: "Fullstack",
    description:
      "An end-to-end system for agricultural operations that helps manage labour booking, equipment rental, and field activity coordination.",
    tech: ["Spring Boot", "React", "Docker", "MySQL"],
    github: "https://github.com/Nirajnnk/FarmConnect.git",
    demo: "#",
    iconKey: "Sprout",
  },
  {
    id: 3,
    title: "Training Management System",
    category: "Microservices",
    description:
      "An enterprise training platform for course administration, batch assignment, trainer allocation, and progress reporting with secure authentication.",
    tech: ["Microservices", "React", "Spring Boot", "Docker", "JWT"],
    github: "https://github.com/Nirajnnk/Training-institute-application.git",
    demo: "#",
    iconKey: "BookOpen",
  },
  {
    id: 4,
    title: "Broken Tiles AI Game",
    category: "AI/Desktop",
    description:
      "A Java Swing-based puzzle game where an AI agent solves the broken tiles sliding puzzle using intelligent search algorithms.",
    tech: ["Java", "Java Swing", "AI Logic", "Algorithms"],
    github: "https://github.com/Nirajnnk/Broken_tiles.git",
    demo: "#",
    iconKey: "Cpu",
  },
  {
    id: 5,
    title: "Multitenant E-commerce Website",
    category: "Frontend",
    description:
      "A modern multitenant storefront with responsive product browsing and a polished shopping experience.\nBuilt with HTML, CSS, Tailwind CSS, Vite, and React for fast, lightweight performance.",
    tech: ["HTML", "CSS", "Tailwind CSS", "Vite", "React"],
    github: "https://github.com/Nirajnnk/Multitenant-E-commerce-Website-.git",
    demo: "#",
    iconKey: "ShoppingCart",
  },
];

export const projectCategories = ["All", "Fullstack", "Frontend", "Microservices", "AI/Desktop"];

// ============================================================
// Education
// ============================================================
export const education = [
  {
    id: 1,
    degree: "B.Tech Computer Science Engineering",
    institution: "Ashokrao Mane Group Of Institution",
    period: "2021 - 2025",
    grade: "CGPA: 7.8",
    iconKey: "GraduationCap",
    color: "#111111",
    description: "Focused on software engineering, data structures, algorithms, databases, and modern web technologies.",
  },
  {
    id: 2,
    degree: "HSC (Higher Secondary Certificate)",
    institution: "Maharashtra State Board",
    period: "2019 - 2021",
    grade: "Merit Student",
    iconKey: "BookOpen",
    color: "#111111",
    description: "Science stream with Computer Science and Mathematics.",
  },
  {
    id: 3,
    degree: "SSC (Secondary School Certificate)",
    institution: "Maharashtra State Board",
    period: "2019",
    grade: "Distinction",
    iconKey: "School",
    color: "#111111",
    description: "Completed secondary education with distinction.",
  },
];

// ============================================================
// Certificates
// ============================================================
export const certificates = [
  {
    id: 1,
    title: "AICTE Full Stack Development",
    issuer: "AICTE",
    year: "2023",
    iconKey: "Award",
    color: "#111111",
    description: "Government-accredited full-stack development certification covering Java, Spring Boot, and React.",
  },
  {
    id: 2,
    title: "Infosys Java Programming",
    issuer: "Infosys Springboard",
    year: "2023",
    iconKey: "Code",
    color: "#111111",
    description: "Advanced Java programming concepts, OOP principles, and enterprise application development.",
  },
  {
    id: 3,
    title: "NPTEL Database Management",
    issuer: "NPTEL (IIT)",
    year: "2023",
    iconKey: "Database",
    color: "#111111",
    description: "Comprehensive DBMS coursework from IIT covering relational databases, SQL, and normalization.",
  },
  {
    id: 4,
    title: "Cyber Security Fundamentals",
    issuer: "Cybersecurity Authority",
    year: "2024",
    iconKey: "Lock",
    color: "#111111",
    description: "Fundamentals of cybersecurity, threat modeling, secure coding, and network security.",
  },
  {
    id: 5,
    title: "MKCL C Programming",
    issuer: "MKCL",
    year: "2022",
    iconKey: "Zap",
    color: "#111111",
    description: "Structured programming in C language, memory management, and algorithm implementation.",
  },
  {
    id: 6,
    title: "MKCL C++ Programming",
    issuer: "MKCL",
    year: "2022",
    iconKey: "Terminal",
    color: "#111111",
    description: "Object-oriented programming in C++, templates, STL, and advanced programming concepts.",
  },
];
