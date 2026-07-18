// ============================================================
// Portfolio Data — Niraj Nitin Kadam
// Central data file — edit this file to update all sections
// ============================================================

export const personalInfo = {
  name: "Niraj Nitin Kadam",
  firstName: "Niraj",
  tagline: "Frontend Developer",
  location: "Kolhapur, Maharashtra",
  email: "niraj123kadam@ggmail.com",
  phone: "+91 8010754100",
  github: "https://github.com/Nirajnnk",
  linkedin: "https://www.linkedin.com/in/niraj-kadam1150/",
  resumeUrl: "/resume.pdf",
  summary:
    "Passionate Frontend & Java Full Stack Developer with hands-on experience building scalable web applications using React, JavaScript, Spring Boot, REST APIs, and modern UI technologies. Strong understanding of frontend architecture, responsive design, API integration, and clean coding practices. Passionate about creating beautiful user experiences while writing maintainable production-ready code. Seeking opportunities where I can contribute and grow as a Frontend Engineer.",
};

export const typingRoles = [
  "Frontend Developer",
  "React Developer",
  "Java Fullstack Developer",
  "Problem Solver",
  "Open to Opportunities",
];

export const aboutStats = [
  { label: "CGPA", value: "7.8", icon: "🎓" },
  { label: "Projects", value: "4+", icon: "🚀" },
  { label: "Internships", value: "3", icon: "💼" },
  { label: "Certifications", value: "6+", icon: "🏆" },
];

export const languages = ["English", "Hindi", "Marathi"];

export const floatingIcons = [
  { name: "HTML", color: "#E34F26" },
  { name: "CSS", color: "#264DE4" },
  { name: "JS", color: "#F7DF1E" },
  { name: "React", color: "#61DAFB" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "Git", color: "#F05032" },
  { name: "Spring", color: "#6DB33F" },
  { name: "Docker", color: "#2496ED" },
];

// ============================================================
// Skills
// ============================================================
export const skillCategories = [
  {
    category: "Frontend",
    icon: "🎨",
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
    icon: "⚙️",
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
    icon: "🗄️",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "SQL", level: 90 },
    ],
  },
  {
    category: "Tools",
    icon: "🔧",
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
    color: "#3B82F6",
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
    color: "#8B5CF6",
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
    color: "#06B6D4",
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
      "A full-featured digital banking and stock trading platform with user authentication, account management, real-time transaction history, and portfolio tracking. Features JWT-based secure authentication and PostgreSQL for persistent data storage.",
    tech: ["Java", "Spring Boot", "React", "JWT", "PostgreSQL"],
    github: "https://github.com/Nirajnnk",
    demo: "#",
    gradient: "from-blue-600 to-indigo-600",
    icon: "🏦",
  },
  {
    id: 2,
    title: "Farmer Labour & Equipment Management",
    category: "Fullstack",
    description:
      "An end-to-end management system for agricultural enterprises. Enables booking of farming labour, equipment rental, and tracking of field operations. Containerized with Docker for easy deployment.",
    tech: ["Spring Boot", "React", "Docker", "MySQL"],
    github: "https://github.com/Nirajnnk",
    demo: "#",
    gradient: "from-emerald-500 to-teal-600",
    icon: "🌾",
  },
  {
    id: 3,
    title: "Training Management System",
    category: "Microservices",
    description:
      "Enterprise-grade training platform built using microservices architecture. Supports course management, batch assignment, trainer allocation, progress tracking, and reporting with secure JWT authentication.",
    tech: ["Microservices", "React", "Spring Boot", "Docker", "JWT"],
    github: "https://github.com/Nirajnnk",
    demo: "#",
    gradient: "from-violet-600 to-purple-700",
    icon: "📚",
  },
  {
    id: 4,
    title: "Broken Tiles AI Game",
    category: "AI/Desktop",
    description:
      "A Java Swing-based puzzle game where an AI agent solves the broken tiles (sliding puzzle) using intelligent search algorithms (BFS/A*). Features interactive gameplay with animated tile movements and score tracking.",
    tech: ["Java", "Java Swing", "AI Logic", "Algorithms"],
    github: "https://github.com/Nirajnnk",
    demo: "#",
    gradient: "from-orange-500 to-rose-600",
    icon: "🤖",
  },
];

export const projectCategories = ["All", "Fullstack", "Microservices", "AI/Desktop"];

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
    icon: "🎓",
    color: "#3B82F6",
    description: "Focused on software engineering, data structures, algorithms, databases, and modern web technologies.",
  },
  {
    id: 2,
    degree: "HSC (Higher Secondary Certificate)",
    institution: "Maharashtra State Board",
    period: "2019 - 2021",
    grade: "Merit Student",
    icon: "📚",
    color: "#8B5CF6",
    description: "Science stream with Computer Science and Mathematics.",
  },
  {
    id: 3,
    degree: "SSC (Secondary School Certificate)",
    institution: "Maharashtra State Board",
    period: "2019",
    grade: "Distinction",
    icon: "🏫",
    color: "#06B6D4",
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
    icon: "🏛️",
    color: "#3B82F6",
    description: "Government-accredited full-stack development certification covering Java, Spring Boot, and React.",
  },
  {
    id: 2,
    title: "Infosys Java Programming",
    issuer: "Infosys Springboard",
    year: "2023",
    icon: "💡",
    color: "#8B5CF6",
    description: "Advanced Java programming concepts, OOP principles, and enterprise application development.",
  },
  {
    id: 3,
    title: "NPTEL Database Management",
    issuer: "NPTEL (IIT)",
    year: "2023",
    icon: "🗄️",
    color: "#06B6D4",
    description: "Comprehensive DBMS coursework from IIT covering relational databases, SQL, and normalization.",
  },
  {
    id: 4,
    title: "Cyber Security Fundamentals",
    issuer: "Cybersecurity Authority",
    year: "2024",
    icon: "🔐",
    color: "#10B981",
    description: "Fundamentals of cybersecurity, threat modeling, secure coding, and network security.",
  },
  {
    id: 5,
    title: "MKCL C Programming",
    issuer: "MKCL",
    year: "2022",
    icon: "⚡",
    color: "#F59E0B",
    description: "Structured programming in C language, memory management, and algorithm implementation.",
  },
  {
    id: 6,
    title: "MKCL C++ Programming",
    issuer: "MKCL",
    year: "2022",
    icon: "🔷",
    color: "#EF4444",
    description: "Object-oriented programming in C++, templates, STL, and advanced programming concepts.",
  },
];
