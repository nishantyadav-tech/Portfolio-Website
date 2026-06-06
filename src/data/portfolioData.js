// ============================================================
//  portfolioData.js  –  All content data for the portfolio
// ============================================================

export const personalInfo = {
  name: "Nishant Yadav",
  subtitle: "Aspiring Full Stack Developer",
  tagline: "Available for Opportunities",
  description:
    "Computer Science undergrad building scalable web applications with React, Node.js & MongoDB. Core Lead at GDG. 200+ LeetCode problems solved.",
  email: "nishantyadav.tech@gmail.com",
  phone: "+91 8930715319",
  location: "Rewari, Haryana",
  github: "https://github.com/nishantyadav-tech",
  githubHandle: "nishantyadav-tech",
  linkedin: "https://www.linkedin.com/in/nishant-yadav-914684289",
  linkedinHandle: "LinkedIn",
};

export const stats = [
  { num: "92%",  label: "NPTEL Java Score" },
  { num: "200+", label: "LeetCode Problems" },
  { num: "Top 20", label: "EPOCH Hackathon" },
  { num: "10+",  label: "REST APIs Built" },
];

export const aboutText = [
  "I'm a <strong>Computer Science undergraduate</strong> at Dronacharya College of Engineering, Gurugram, with a deep passion for building full-stack web applications that are both performant and user-focused.",
  "My work spans <strong>React.js frontends</strong> to <strong>Node.js/Express backends</strong>, with solid expertise in REST API design, JWT authentication, and database management with MongoDB & MySQL.",
  "Beyond code, I'm a <strong>published AI researcher</strong> with work accepted at the 10th International Conference on ICT for Sustainable Development (ICT4SD), focused on AI in Fake News Detection.",
  "I scored <strong>92% in NPTEL's Programming in Java</strong> certification from IIT Kharagpur — and I'm always pushing to learn more.",
];

export const skillGroups = [
  {
    icon: "⚡",
    title: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design", "UI/UX"],
  },
  {
    icon: "🛠",
    title: "Backend",
    tags: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    icon: "🗄",
    title: "Databases",
    tags: ["MongoDB", "MySQL"],
  },
  {
    icon: "💻",
    title: "Languages",
    tags: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    icon: "📚",
    title: "Libraries",
    tags: ["NumPy", "Pandas", "React.js"],
  },
  {
    icon: "🔧",
    title: "Tools & Env",
    tags: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Eclipse IDE", "Excel"],
  },
];

export const projects = [
  {
    num: "01",
    title: "Smart Study Planner",
    description:
      "A full-stack responsive web app for automated study schedule generation — reduced planning time from 30–40 minutes to under 5 minutes through a priority-based scheduling algorithm.",
    bullets: [
      "Built with React.js and Node.js (Express) — validated by 10–15 test users",
      "Designed and implemented 10+ REST API endpoints for task management, authentication & schedule processing",
      "Achieved 6–8× improvement in study planning speed and consistency",
      "Secure JWT auth + password hashing; integrated MongoDB/MySQL for persistent storage",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "MySQL", "JWT"],
  },
  {
    num: "02",
    title: "AIRBNB — Book. Stay. Enjoy.",
    description:
      "A full-stack Airbnb-inspired web app enabling users to list, manage, and book rental properties with a responsive, user-friendly interface.",
    bullets: [
      "Implemented secure authentication with separate host & guest roles via session/JWT",
      "Developed CRUD for property listings, booking management and user interactions using RESTful APIs",
      "Integrated image upload functionality and optimized backend routing with Node.js + Express.js",
      "Responsive frontend using EJS, HTML, CSS — seamless across desktop & mobile",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "HTML", "CSS", "JavaScript"],
  },
  {
    num: "03",
    title: "News Junction — Smart News Web App",
    description:
      "A responsive news web application that dynamically fetches and displays real-time global news with category browsing, live search, and a stunning UI.",
    bullets: [
      "Category-based browsing, live search & trending news sections for enhanced content discovery",
      "Interactive dark/light theme switcher and multilingual support (English & Hindi)",
      "Immersive UI: animated particle backgrounds, smooth transitions, modern responsive layouts",
      "Optimized frontend performance ensuring cross-device compatibility",
    ],
    stack: ["HTML", "CSS", "JavaScript", "News API"],
  },
];

export const achievements = [
  {
    icon: "🏆",
    title: "Selected in Top 20 Teams — EPOCH Hackathon",
    detail:
      "Competed against 150+ teams at IIIT Delhi's EPOCH Hackathon, earning a spot in the prestigious top 20 finalists.",
    badge: "150+ Teams Competed",
    badgeType: "pink",
  },
  {
    icon: "📄",
    title: "AI in Fake News Detection — Published Research",
    detail:
      "Research paper accepted at the 10th International Conference on ICT for Sustainable Development (ICT4SD). Explores AI methodologies for combating misinformation.",
    badge: "ICT4SD Conference",
    badgeType: "pink",
  },
  {
    icon: "🎓",
    title: "NPTEL Elite Certificate — Programming in Java",
    detail:
      "Scored 92% in IIT Kharagpur's NPTEL certification — Online Assignments: 24.75/25, Proctored Exam: 66.75/75. Awarded 4 credits.",
    badge: "92% Score · IIT Kharagpur",
    badgeType: "green",
  },
  {
    icon: "⚔️",
    title: "200+ LeetCode Problems Solved",
    detail:
      "Consistently solved algorithmic challenges across Arrays, Strings, Dynamic Programming, Graphs and Trees — sharpening problem-solving at scale.",
    badge: "Arrays · DP · Graphs · Trees",
    badgeType: "green",
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Dronacharya College of Engineering, Gurugram University",
    year: "Currently Enrolled",
    score: "Pursuing",
    scoreColor: "green",
  },
  {
    degree: "12th Standard — CBSE",
    school: "R.P.S Public School",
    year: "2022 – 2023",
    score: "76%",
    scoreColor: "accent",
  },
  {
    degree: "10th Standard — CBSE",
    school: "R.P.S Public School",
    year: "2020 – 2021",
    score: "75%",
    scoreColor: "accent",
  },
];

export const leadership = {
  icon: "🔮",
  role: "Core Lead",
  org: "Google Developer Groups (GDG) — Dronacharya College of Engineering",
  desc: "Led and organized technical events, hackathons, workshops, and developer community initiatives. Managed cross-functional teams, coordinated operations, and fostered innovation, leadership, and technical growth among students — building a thriving developer ecosystem on campus.",
};

export const certifications = [
  "Software Testing — Udemy",
  "Core Java — TCA",
  "Python — Infosys",
  "Full Stack Web Development — Apna College",
  "Programming in Java — IIT Kharagpur (NPTEL)",
];
