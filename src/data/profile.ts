export const profile = {
  name: "Manpreet Singh",
  role: "Full Stack Developer",
  location: "Mohali, India",
  email: "manpreet02701@gmail.com",
  phone: "+91 6239791553",
  phoneHref: "tel:+916239791553",
  proof:
    "4+ years shipping MERN products — from school systems to restaurant QR menus.",
  summary:
    "Full Stack Developer with 4+ years of experience in designing, developing, and maintaining scalable web applications using React.js, Node.js, Express.js, JavaScript, MySQL, and MongoDB. Skilled in building responsive user interfaces, developing RESTful APIs, and optimizing application performance. Experienced in translating business requirements into reliable, user-friendly solutions while writing clean, maintainable code. A quick learner and collaborative team player committed to delivering high-quality software.",
  languages: ["English", "Hindi", "Punjabi"],
  photo: "/manpreet-singh.png",
  cv: "/Manpreet-Singh-CV.pdf",
};

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const facts = [
  { label: "Based in", value: profile.location },
  { label: "Languages", value: profile.languages.join(", ") },
  { label: "Focus", value: "Interfaces, REST APIs, and data" },
] as const;

export type ExperienceItem = {
  company: string;
  place?: string;
  role: string;
  dates: string;
  current?: boolean;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Technibit Solutions",
    place: "Chennai",
    role: "Full Stack Developer",
    dates: "Aug 2026 – Present",
    current: true,
    points: [
      "Designed and implemented end-to-end web solutions from requirement analysis to deployment using the MERN stack.",
      "Managed deployments, resolved production issues, and optimized application performance and reliability.",
    ],
  },
  {
    company: "76 East Technologies",
    place: "Mohali",
    role: "Full Stack Developer",
    dates: "Nov 2022 – Jul 2026",
    points: [
      "Developed and maintained a large-scale web application using React.js, Node.js, Express.js, MySQL, and MongoDB.",
      "Built responsive front-end interfaces, developed RESTful APIs, designed and optimized databases, and integrated third-party services to deliver complete end-to-end features.",
      "Managed application deployment, monitored production environments, implemented performance optimizations, and provided ongoing maintenance and feature enhancements.",
    ],
  },
  {
    company: "Excellence Technology",
    role: "MERN Stack Intern",
    dates: "Jan 2022 – Jun 2022",
    points: [
      "Developed responsive web applications using React.js, Node.js, Express.js, and MongoDB, while learning full-stack development concepts and best practices.",
      "Built REST APIs, integrated databases, fixed bugs, and collaborated with senior developers throughout the software development lifecycle, from development to deployment.",
    ],
  },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  summary: string;
  details: string;
  stack: string[];
  links: ProjectLink[];
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    title: "Lovestrong Marriage",
    summary: "Couples and retreat operations, with email built into the workflow.",
    details:
      "A MERN product for managing couples and retreat data and sending email. Built with React, Node.js, MySQL, and Bootstrap, and hosted on InMotion.",
    stack: ["React", "Node.js", "MySQL", "Bootstrap"],
    image: "/lovestrong-logo.png",
    imageAlt: "Lovestrong Marriage logo",
    links: [
      {
        label: "Visit site",
        href: "https://lovestrong.koolderbyacademy.com/login",
      },
    ],
  },
  {
    title: "kdptech.us",
    summary: "Enovle staff portal for running university course delivery.",
    details:
      "Staff sign in to one admin app for universities and classes, study materials, residencies, students, meetings, and email. Roles are ADMIN, SUBADMIN, and GUEST. Modules cover people and attendance, schedule and Zoom, Gmail and Drive mail, records, PLB and job crawling, a scrum board, and a dashboard of revenue, universities, classes, and students.",
    stack: ["React", "Node.js", "Admin portal"],
    image: "/kool-derby-logo.png",
    imageAlt: "Kool Derby Academy logo",
    links: [{ label: "kdptech.us", href: "https://kdptech.us" }],
  },
  {
    title: "AllMenu.eu",
    summary: "Multi-language QR menus so restaurants can take orders from the table.",
    details:
      "Restaurant owners add and manage e-menus and upload QR codes customers use to place orders. Built with React, Node.js, and MySQL, and hosted on DigitalOcean.",
    stack: ["React", "Node.js", "MySQL", "DigitalOcean"],
    links: [{ label: "allmenu.eu", href: "https://allmenu.eu" }],
  },
  {
    title: "Chrome Extensions",
    summary: "Screen capture, plus a daily quote written into Gmail signatures.",
    details:
      "76East Screen Capture saves the screen as an image or video. Be Happiful — Quote of the Day updates an email signature with the daily quote, lets people remove it, and shows the last seven days in the popup.",
    stack: ["JavaScript", "Chrome Extension"],
    links: [
      {
        label: "Screen Capture",
        href: "https://chromewebstore.google.com/search/76East-Screencapture",
      },
      {
        label: "Daily Quotes",
        href: "https://chromewebstore.google.com/detail/daily-quotes-for-gmail-si/heopainnablnnfbibjnehbjkdpokpllk",
      },
    ],
  },
  {
    title: "Shuttle Management System",
    summary: "Routes, passengers, and fares for web and mobile shuttle operations.",
    details:
      "Admins track shuttles, assign routes, manage passenger details, and set dynamic pricing. The system covers route planning, passenger management, and fare calculation.",
    stack: ["Web", "Mobile"],
    links: [],
  },
  {
    title: "Edvantum",
    summary: "A school platform for attendance, communication, scheduling, and fees.",
    details:
      "Full-stack school management with GPS attendance and JWT-based access control. Built with React, Node.js, and MongoDB.",
    stack: ["React", "Node.js", "MongoDB", "JWT"],
    links: [{ label: "edvantum.com", href: "https://www.edvantum.com/home" }],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    title: "Data",
    items: ["MySQL", "MongoDB"],
  },
] as const;

export type EducationItem = {
  credential: string;
  school: string;
  dates: string;
  result: string;
  featured?: boolean;
};

export const education: EducationItem[] = [
  {
    credential: "Bachelors in Computer Science Engineering",
    school: "Shaheed Bhagat Singh State Technical Campus, Ferozepur",
    dates: "2018 – 2022",
    result: "8.0 SGPA",
    featured: true,
  },
  {
    credential: "Intermediate (PSEB)",
    school:
      "Senior Secondary Residential School For Meritorious Students, Jalandhar",
    dates: "2017 – 2018",
    result: "80%",
  },
  {
    credential: "Matriculation (PSEB)",
    school: "Govt. High School Burewal, Kapurthala",
    dates: "2015 – 2016",
    result: "82%",
  },
];
