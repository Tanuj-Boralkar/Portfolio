// Centralized content for the portfolio.
// Update this file to change any text across the site.

export const profile = {
  name: "Tanuj Boralkar",
  title: "MERN Stack Developer | Full-Stack Web Developer",
  location: "Hinjewadi, Pune, Maharashtra",
  email: "tanujboralkar72@gmail.com",
  linkedin: "http://www.linkedin.com/in/tanuj-boralkar-aa6553235/",
  github: "https://github.com/Tanuj-Boralkar",
  resumeUrl: "/resume.pdf",
  heroIntro:
    "Full-Stack Developer with hands-on experience designing, building, and deploying scalable web applications using the MERN stack.",
};

export const about = {
  heading: "About Me",
  paragraph:
    "Full-Stack Developer with hands-on experience designing, building, and deploying scalable web and mobile applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). Skilled in developing RESTful APIs, responsive user interfaces, and database solutions across SQL and NoSQL systems, with practical exposure to Docker, AWS, and Firebase.",
  highlights: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "REST APIs",
    "Bootstrap",
    "Git/GitHub",
    "Netlify",
  ],
};

// Each skill maps to a react-icons component name resolved in Skills.jsx
export const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript ES6+", icon: "SiJavascript" },
      { name: "Python", icon: "SiPython" },
      { name: "SQL", icon: "SiMysql" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "SiReact" },
      { name: "React Native", icon: "SiReact" },
      { name: "Redux", icon: "SiRedux" },
      { name: "HTML5", icon: "SiHtml5" },
      { name: "CSS3", icon: "SiCss" },
      { name: "Bootstrap 5", icon: "SiBootstrap" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Express.js", icon: "SiExpress" },
      { name: "REST APIs", icon: "TbApi" },
      { name: "FastAPI", icon: "SiFastapi" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "MySQL", icon: "SiMysql" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Netlify", icon: "SiNetlify" },
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "Docker", icon: "SiDocker" },
      { name: "AWS", icon: "FaAws" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Postman", icon: "SiPostman" },
      { name: "VS Code", icon: "TbBrandVscode" },
      { name: "GitHub Copilot", icon: "SiGithubcopilot" },
      { name: "ChatGPT", icon: "FaRobot" },
      { name: "Claude", icon: "TbSparkles" },
    ],
  },
];

export const experience = [
  {
    role: "Software Development Trainee",
    company: "Scaleful Technologies",
    duration: "April 2026 – Present",
    points: [
      "Build full-stack web applications using React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript.",
      "Develop responsive and reusable UI components integrated with REST API backends.",
      "Design and implement backend modules and database operations.",
      "Work with MongoDB, SQL and Firebase data stores.",
      "Deploy and maintain applications on Netlify.",
      "Apply Docker and AWS fundamentals.",
      "Contribute to major full-stack projects and feature releases.",
    ],
  },
];

export const projects = [
  {
    title: "MERN Stack Web Applications",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    description:
      "Developed multiple full-stack web applications with responsive React interfaces, scalable Node.js/Express backends and RESTful API integration.",
    features: [
      "Responsive React UI",
      "REST API integration",
      "MongoDB",
      "Reusable components",
      "Client-side routing",
      "Netlify deployment",
    ],
    githubUrl: "https://github.com/Tanuj-Boralkar",
    liveUrl: "",
  },
  {
    title: "Company Visitor Management System",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    description:
      "A secure digital platform designed to replace manual paper-based visitor logs.",
    features: [
      "Visitor registration",
      "Visitor tracking",
      "Badge generation",
      "Visit history",
      "Real-time data storage",
      "Responsive UI",
    ],
    githubUrl: "https://github.com/Tanuj-Boralkar",
    liveUrl: "",
  },
  {
    title: "Online DJ Management System",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    description:
      "An online DJ booking management system designed to simplify DJ and event booking processes.",
    features: [
      "User authentication",
      "DJ management",
      "Customer management",
      "Booking requests",
      "Booking management",
      "Admin dashboard",
    ],
    githubUrl: "https://github.com/Tanuj-Boralkar",
    liveUrl: "",
  },
];

export const education = [
  {
    degree: "Master of Computer Application",
    institution: "Suryadatta Institute of Management and Mass Communication",
    university: "SPPU University, Pune",
    duration: "2022 – 2024",
    grade: "CGPA: 7.12/10",
  },
  {
    degree: "Bachelor of Commerce",
    institution: "SBES College of Arts & Commerce",
    university: "BAMU University, Aurangabad",
    duration: "2019 – 2022",
    grade: "CGPA: 7.55/10",
  },
];

export const contact = {
  heading: "Let's Work Together",
  text:
    "I'm currently looking for opportunities where I can apply my full-stack development skills and contribute to building scalable and user-friendly applications.",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
