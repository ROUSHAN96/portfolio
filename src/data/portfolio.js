// All site content lives here. Update this file to change what the portfolio shows;
// the components only handle layout and styling.

import {
  Award,
  Brain,
  BriefcaseBusiness,
  Building2,
  ChartLine,
  Code,
  Cpu,
  GraduationCap,
  Medal,
  MessagesSquare,
  Route,
  Server,
  ShoppingCart,
  Sparkles,
  Star,
  Store,
  Trophy,
  Users,
} from "lucide-react";
import {
  SiArduino,
  SiC,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiElasticsearch,
  SiExpress,
  SiFastify,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiKeras,
  SiLeetcode,
  SiMinio,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNumpy,
  SiOracle,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiRaspberrypi,
  SiReact,
  SiRedis,
  SiRedux,
  SiScikitlearn,
  SiSocketdotio,
  SiSpyderide,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVite,
  SiZod,
} from "react-icons/si";
import {
  FaChartLine,
  FaDatabase,
  FaJava,
  FaLinkedinIn,
  FaListCheck,
  FaRobot,
  FaShieldHalved,
  FaUserLock,
  FaXTwitter,
} from "react-icons/fa6";
import { TbBrandVscode } from "react-icons/tb";

export const PROFILE = {
  name: "Roushan Raj",
  firstName: "Roushan",
  roles: ["Full-Stack Developer", "Software Engineer", "Deep Learning Enthusiast", "Problem Solver"],
  tagline:
    "Computer Science undergraduate at NIT Arunachal Pradesh and former Software Engineering Intern at Accenture. I build fast, scalable web applications end to end, from polished interfaces in React and Next.js to robust back ends with Node.js, PostgreSQL and Docker.",
  badge: "SWE Intern @ Accenture · B.Tech CSE '27",
  location: "Bengaluru, Karnataka, India",
  email: "rajroushan100@gmail.com",
  photo: "/assets/hero.jpeg",
  resumeUrl: "https://drive.google.com/file/d/1mA2VDxwg3BeFuKQpS4dTX07yL3dyHP19/view?usp=drive_link",
  cgpa: "8.82",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/ROUSHAN96", icon: SiGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/roushan-raj-8315a62b8/",
    icon: FaLinkedinIn,
  },
  { label: "LeetCode", href: "https://leetcode.com/u/ROUSHAN_RAJ_17/", icon: SiLeetcode },
  { label: "X (Twitter)", href: "https://x.com/ROUSHAN_RAJ_17", icon: FaXTwitter },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: "1 Lakh+", label: "Monthly users served" },
  { value: "1000+", label: "LeetCode problems" },
  { value: PROFILE.cgpa, label: "CGPA at NIT AP" },
  { value: "8+", label: "Projects shipped" },
];

export const ABOUT = {
  paragraphs: [
    "I'm a Computer Science undergraduate at NIT Arunachal Pradesh and a full-stack developer who loves building scalable, production-ready web applications. I care about clean architecture, performance and the small details that make software feel effortless to use.",
    "I architected my institute's official website, which now serves over 1 lakh users every month, and spent the summer of 2026 as a Software Engineering Intern at Accenture building an enterprise helpdesk ticketing system. Alongside web development, I build deep learning models, and I've solved 1000+ problems on LeetCode.",
    "Away from the keyboard, I compete in swimming and basketball at Inter-NIT level.",
  ],
  highlights: [
    {
      icon: GraduationCap,
      title: "Education",
      description: `B.Tech CSE, NIT Arunachal Pradesh · CGPA ${PROFILE.cgpa}/10`,
    },
    {
      icon: BriefcaseBusiness,
      title: "Experience",
      description: "Software Engineering Intern, Accenture (May – Jul 2026)",
    },
    {
      icon: Code,
      title: "Projects",
      description: "Including the NIT AP website, used by 1 lakh+ users a month",
    },
    {
      icon: Sparkles,
      title: "Languages",
      description: "Fluent in English and Hindi",
    },
  ],
};

// Newest first.
export const TIMELINE = [
  {
    type: "work",
    role: "Software Engineering Intern",
    organization: "Accenture",
    team: "AEH Internship",
    period: "May 2026 – Jul 2026",
    summary: "Designed and developed an end-to-end Helpdesk Ticketing Management System.",
    highlights: [
      "Engineered relational database schemas, triggers and stored procedures in PL/SQL to manage the full ticket lifecycle.",
      "Implemented automated routing algorithms that drastically reduced manual ticket assignment overhead and processing delays.",
      "Integrated role-based access control (RBAC) for secure data isolation between clients, agents and admins.",
      "Optimized complex SQL queries and dynamic Oracle APEX page components to handle concurrent enterprise traffic.",
    ],
    tags: ["Oracle APEX", "PL/SQL", "SQL", "Relational Databases", "RBAC"],
  },
  {
    type: "education",
    role: "B.Tech in Computer Science & Engineering",
    organization: "National Institute of Technology, Arunachal Pradesh",
    period: "Aug 2023 – Jun 2027",
    summary: `CGPA: ${PROFILE.cgpa} / 10`,
    highlights: [
      "Training and Placement Student Coordinator.",
      "Represented the institute in swimming and basketball at Inter-NIT level.",
    ],
  },
];

export const TIMELINE_ICONS = { work: BriefcaseBusiness, education: GraduationCap };

export const ACHIEVEMENTS = [
  {
    icon: Code,
    title: "1000+ LeetCode Problems",
    description: "Solved over 1,000 data structures and algorithms problems.",
    href: "https://leetcode.com/u/ROUSHAN_RAJ_17/",
  },
  {
    icon: Trophy,
    title: "1st Place, Bibox Lab Hackathon",
    description: "First place in a hardware hackathon using Arduino and Raspberry Pi.",
  },
  {
    icon: Medal,
    title: "NCC B Certificate",
    description: "National Cadet Corps B Certificate holder.",
  },
  {
    icon: Users,
    title: "Student Coordinator",
    description: "Training and Placement Cell, NIT Arunachal Pradesh.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      { name: "SQL / PL/SQL", icon: FaDatabase, color: "#C74634" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress },
      { name: "Fastify", icon: SiFastify },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Oracle DB", icon: SiOracle, color: "#F80000" },
      { name: "Oracle APEX", icon: SiOracle, color: "#C74634" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
      { name: "Elasticsearch", icon: SiElasticsearch, color: "#00BFB3" },
      { name: "Prisma ORM", icon: SiPrisma },
    ],
  },
  {
    title: "Cloud, DevOps & Security",
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "MinIO", icon: SiMinio, color: "#C72E49" },
      { name: "BullMQ", icon: FaListCheck, color: "#E0234E" },
      { name: "Better Auth", icon: FaShieldHalved },
      { name: "Zod", icon: SiZod, color: "#3E67B1" },
      { name: "RBAC", icon: FaUserLock, color: "#14B8A6" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Pandas", icon: SiPandas, color: "#E70488" },
      { name: "Seaborn", icon: FaChartLine, color: "#4C72B0" },
      { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "Keras", icon: SiKeras, color: "#D00000" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "Gymnasium", icon: FaRobot, color: "#0081A5" },
      { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
      { name: "Jupyter Notebook", icon: SiJupyter, color: "#F37626" },
      { name: "Spyder", icon: SiSpyderide, color: "#C0392B" },
      { name: "Arduino IDE", icon: SiArduino, color: "#00878F" },
      { name: "Raspberry Pi", icon: SiRaspberrypi, color: "#C51A4A" },
    ],
  },
];

export const SERVICES = [
  {
    icon: Server,
    title: "Full-Stack Web Development",
    description:
      "Scalable web applications with React, Next.js, Node.js and PostgreSQL, from database design and APIs to polished, responsive interfaces.",
  },
  {
    icon: Building2,
    title: "Backend & Database Engineering",
    description:
      "REST APIs, relational schemas, stored procedures and role-based access control, built for reliability and performance under real traffic.",
  },
  {
    icon: Brain,
    title: "Machine Learning & Deep Learning",
    description:
      "Models with TensorFlow, Keras and PyTorch, including ANNs, CNNs, RNNs, LSTMs and autoencoders, from data preparation to deployment.",
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    description:
      "Intelligent agents built on Q-learning and deep reinforcement learning, trained and evaluated in Gymnasium environments.",
  },
];

const GITHUB = "https://github.com/ROUSHAN96";
const repo = (name) => `${GITHUB}/${name}`;

export const GITHUB_REPOS_URL = `${GITHUB}?tab=repositories`;

export const PROJECT_CATEGORIES = ["All", "Full-Stack", "Frontend", "Machine Learning", "Algorithms"];

// Projects with an `image` use it as the cover; the rest get a gradient cover with their icon.
export const PROJECTS = [
  {
    title: "NIT Arunachal Pradesh Official Website",
    category: "Full-Stack",
    date: "Mar 2026",
    description:
      "The institute's official platform, serving 1 lakh+ monthly active users, with an integrated CMS. A decoupled monorepo with a static client, SSR admin panel, Fastify REST API, Prisma/PostgreSQL schema with RBAC, and automated faculty publication sync via the OpenAlex API.",
    tech: ["Next.js 16", "React 19", "Fastify", "PostgreSQL", "Prisma", "Docker", "Nginx"],
    icon: Building2,
    gradient: "from-sky-600 via-cyan-500 to-teal-400",
    live: "https://nitap.ac.in",
    featured: true,
  },
  {
    title: "Campus Connect",
    category: "Full-Stack",
    date: "Dec 2025",
    description:
      "A containerized campus marketplace with Elasticsearch-powered search, BullMQ background jobs, real-time SSE notifications over Redis Pub/Sub, MinIO object storage, Better Auth, Zod validation and Nginx rate limiting.",
    tech: ["Next.js 15", "PostgreSQL", "Prisma", "Redis", "Elasticsearch", "BullMQ", "Docker"],
    icon: Store,
    gradient: "from-violet-600 via-purple-500 to-fuchsia-400",
    live: "https://connect.nitap.ac.in/",
    featured: true,
  },
  {
    title: "ShopZet: E-Commerce Cart & Checkout",
    category: "Full-Stack",
    description:
      "A production-grade shopping cart and checkout with a searchable catalog, persistent cart, Zod-validated two-step checkout and order confirmation, built on a layered architecture following SOLID principles.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod"],
    icon: ShoppingCart,
    gradient: "from-emerald-600 via-teal-500 to-cyan-400",
    live: "https://zetwerk-rr.vercel.app",
    source: repo("insta_hire_zetwerk"),
  },
  {
    title: "Stock Market Predictor",
    category: "Machine Learning",
    date: "Aug 2024",
    description:
      "A stacked LSTM model trained on historical prices from yfinance, normalized into time-series sequences and evaluated with MSE, deployed as an interactive Streamlit app for live predictions.",
    tech: ["Python", "TensorFlow", "Keras", "LSTM", "Streamlit"],
    icon: ChartLine,
    image: "/assets/stock.jpeg",
    live: "https://6ixo6a9cqfqkvcbctrpg8l.streamlit.app/",
    source: repo("Stock-Market-Forecasting-"),
  },
  {
    title: "Real-Time Chat App",
    category: "Full-Stack",
    description:
      "Instant group messaging over WebSockets, with a Node.js and Express server broadcasting messages to every connected client in real time.",
    tech: ["Node.js", "Express", "Socket.IO", "JavaScript"],
    icon: MessagesSquare,
    gradient: "from-indigo-600 via-blue-500 to-sky-400",
    live: "https://real-time-chat-app-vt0q.onrender.com",
    source: repo("Real-Time-Chat-App"),
  },
  {
    title: "Feedback Collection System",
    category: "Frontend",
    description:
      "A responsive single-page app for collecting and displaying user feedback, built with React and styled with Tailwind CSS.",
    tech: ["React", "Vite", "Tailwind CSS"],
    icon: Star,
    gradient: "from-rose-600 via-pink-500 to-orange-400",
    live: "https://feed-back-collection-system.vercel.app",
    source: repo("FeedBack-Collection-System"),
  },
  {
    title: "Sorting Visualizer",
    category: "Algorithms",
    description:
      "Step-by-step animated visualizations of classic sorting algorithms that make their behaviour easy to understand.",
    tech: ["JavaScript", "HTML", "CSS", "Algorithms"],
    icon: Award,
    image: "/assets/sorting.jpeg",
    live: "https://roushan96.github.io/SORTING-VISUALIZER/",
    source: repo("SORTING-VISUALIZER"),
  },
  {
    title: "Shortest Path Finder",
    category: "Algorithms",
    description:
      "An interactive grid that visualizes how pathfinding algorithms discover the shortest route between two points.",
    tech: ["JavaScript", "HTML", "CSS", "Graph Algorithms"],
    icon: Route,
    image: "/assets/path.jpeg",
    live: "https://roushan96.github.io/SHORTEST-PATH-FINDER/",
    source: repo("SHORTEST-PATH-FINDER"),
  },
];
