export const personalInfo = {
  name: "Lezil Ocharan Orgasa",
  firstName: "Lezil",
  initials: "LO",
  handle: "lezorgasa",
  role: "Web Developer & UI Designer",
  roles: [
    "Frontend Developer",
    "UI / Responsive Web Designer",
    "BSIT 4A",
    "Technical Support Specialist",
  ],
  bio: "Knowledgeable in web development, responsive user interface design, and database management. Passionate about building clean, accessible web experiences with React.js, Tailwind CSS, and MySQL.",
  email: "lezorgasa@gmail.com",
  phone: "09703082786",
  location: "Legazpi City / Guinobatan, Albay",
  school: "Computer Arts and Technological College, Inc. (CATC)",
  program: "BSIT 4A",
  resumeUrl: "/resume.html",
  availability: "Open for OJT, Internships & Entry-Level Web Dev Roles",
};

export const about = {
  summary:
    "Knowledgeable in web development, responsive user interface design, and database management. Has experience using React.js, Tailwind CSS, HTML, and CSS to develop user-friendly web interfaces. Familiar with MySQL for database creation and management, as well as Git and GitHub for source code management. Possesses basic technical skills in computer hardware troubleshooting, software installation, and system maintenance. Willing to learn new technologies, improve technical abilities, and contribute to software development projects.",
  softSkills: [
    "Attention to Detail",
    "Continuous Learner",
    "Team Collaboration",
    "Problem Solving",
    "Adaptability",
    "User-Centered Thinking",
  ],
  interests: [
    "Responsive UI Design",
    "Frontend Engineering",
    "Database Systems",
    "Cybersecurity Basics",
    "Digital Transformation",
    "Hardware Diagnostics",
  ],
};

export const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    subtitle: "Core web markup & styling",
    items: [
      { name: "HTML", level: 92, badge: "Proficient" },
      { name: "CSS", level: 90, badge: "Proficient" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development & UI Design",
    subtitle: "Modern responsive interfaces",
    items: [
      { name: "React.js", level: 85, badge: "Intermediate" },
      { name: "Tailwind CSS", level: 90, badge: "Proficient" },
      { name: "Responsive Web Design", level: 92, badge: "Proficient" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "Structured data & queries",
    items: [
      { name: "MySQL", level: 82, badge: "Intermediate" },
      { name: "Database Management", level: 80, badge: "Intermediate" },
    ],
  },
  {
    id: "tools",
    title: "DevOps & Development Tools",
    subtitle: "Version control & workflow",
    items: [
      { name: "Git", level: 84, badge: "Intermediate" },
      { name: "GitHub", level: 85, badge: "Intermediate" },
      { name: "Visual Studio Code", level: 92, badge: "Proficient" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Technical Support",
    subtitle: "Diagnostics & system maintenance",
    items: [
      { name: "Computer Troubleshooting", level: 88, badge: "Proficient" },
      { name: "Hardware Diagnostics", level: 85, badge: "Intermediate" },
      { name: "Basic Computer Maintenance", level: 88, badge: "Proficient" },
      { name: "Hardware & Software Installation", level: 90, badge: "Proficient" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Hour Wash",
    subtitle: "Web-Based Laundry Service Management System",
    tag: "BSIT Capstone Project",
    year: "2025 – 2026",
    category: "Web System",
    status: "Capstone",
    description:
      "A centralized web-based laundry service management platform designed to streamline laundry operations, customer bookings, and real-time order tracking.",
    highlights: [
      "Developed a web-based laundry service management platform designed to improve laundry operations and customer service.",
      "Implemented online laundry booking, walk-in order management, and machine availability monitoring.",
      "Designed features for order tracking, customer management, QR code tagging, and laundry status notifications.",
      "Contributed to the development of a centralized system for managing laundry transactions and operational records.",
    ],
    tech: [
      "React.js",
      "Tailwind CSS",
      "MySQL",
      "QR Code Tagging",
      "Order Tracking",
      "Responsive UI",
    ],
  },
  {
    id: 2,
    title: "Responsive Web Interfaces & UI Designs",
    subtitle: "Modern Multi-Device Frontend Collection",
    tag: "UI / Frontend Works",
    year: "2024 – 2026",
    category: "UI Design",
    status: "Featured",
    description:
      "A curated set of responsive website interfaces crafted with React.js and Tailwind CSS, emphasizing clean visual hierarchy, usability, and cross-device accessibility.",
    highlights: [
      "Created responsive website interfaces using React.js and Tailwind CSS.",
      "Designed user-friendly layouts suitable for desktop, tablet, and mobile devices.",
      "Applied modern web design principles to improve usability and accessibility.",
    ],
    tech: [
      "React.js",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive Web Design",
      "Accessibility",
    ],
  },
];

export const education = [
  {
    id: 1,
    school: "Computer Arts and Technological College, Inc. (CATC)",
    degree: "Bachelor of Science in Information Technology (BSIT 4A)",
    location: "Legazpi City, Albay",
    year: "2023 – Present",
    current: true,
    description:
      "Focused on web application development, responsive UI design, database management, and capstone software engineering.",
    coursework: [
      "Web Development",
      "UI / UX Principles",
      "Database Management (MySQL)",
      "Capstone Project",
      "Cybersecurity",
    ],
  },
  {
    id: 2,
    school: "Malipo National High School",
    degree: "Senior High School – Computer Systems Servicing (CSS)",
    location: "Guinobatan, Albay",
    year: "2020 – 2023",
    current: false,
    description:
      "Built strong foundations in computer hardware diagnostics, troubleshooting, system assembly, and software installation.",
    coursework: [
      "Computer Troubleshooting",
      "Hardware Diagnostics",
      "System Maintenance",
      "OS & Software Installation",
    ],
  },
];

export const certifications = [
  {
    id: 1,
    name: "Cybersecurity",
    org: "Training & Seminar",
    date: "February 24, 2025",
    description:
      "Completed specialized training covering core cybersecurity awareness, threat prevention, and safe digital practices.",
    skillsVerified: ["Cybersecurity Awareness", "Data Protection", "Safe Computing"],
  },
  {
    id: 2,
    name: "Philippine Government Digital Transformation through the eGovPH App",
    org: "Digital Transformation Training",
    date: "2025",
    description:
      "Explored digital public service innovation and citizen-centric e-governance systems powered by the eGovPH platform.",
    skillsVerified: ["Digital Transformation", "e-Governance", "Public Tech Systems"],
  },
];
