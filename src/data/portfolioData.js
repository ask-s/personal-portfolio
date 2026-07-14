import profileImg from "../assets/profile.jpg";

export const personalInfo = {
  name: "Abhishek Singh",
  role: "Python Full Stack Developer",
  titles: ["Python Full Stack Developer", "Python Developer", "React Developer"],
  bio: "I am a Python Full Stack Developer passionate about building robust, secure, and user-friendly web applications. Currently pursuing my BCA, I specialize in combining back-end Python/Flask architectures with front-end React ecosystems.",
  subBio: "Focused on developing clean, responsive applications with structured databases like PostgreSQL, secure REST APIs, and clean component architecture. Currently seeking internship opportunities to contribute and learn.",
  avatar: profileImg,
  email: "abhishek.singh@dev.io", // Placeholder contact email
  location: "India",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resumeUrl: "#",
  lookingFor: [
    "Python Developer Internship",
    "Full Stack Developer Internship",
    "AI Engineer Internship"
  ]
};

export const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 90, iconName: "PythonIcon" },
      { name: "JavaScript", level: 85, iconName: "TypeScriptIcon" },
      { name: "HTML5", level: 90, iconName: "HTMLIcon" },
      { name: "CSS3", level: 88, iconName: "TailwindIcon" }
    ]
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React.js", level: 85, iconName: "ReactIcon" },
      { name: "Flask", level: 88, iconName: "NodeIcon" },
      { name: "REST APIs", level: 85, iconName: "GraphQLIcon" }
    ]
  },
  {
    category: "Databases & Tools",
    skills: [
      { name: "PostgreSQL", level: 82, iconName: "DbIcon" },
      { name: "Git", level: 85, iconName: "GitIcon" },
      { name: "GitHub", level: 88, iconName: "DeployIcon" }
    ]
  }
];

export const projects = [
  {
    id: "ai-interview-portal",
    title: "AI Interview Preparation Portal",
    description: "An AI-powered interview prep platform featuring custom questionnaire streams, historical metrics logging, and user authentication.",
    longDescription: "The AI Interview Preparation Portal is designed to help candidates prepare for technical interviews. The back-end manages secure user authentication flows and stores detailed interview histories in PostgreSQL. The system dynamically serves AI-based interview questions tailored to different job profiles. Built with a streamlined, responsive user interface.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "Flask", "PostgreSQL", "Streamlit", "User Authentication", "AI Questions"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    features: [
      "Secure User Authentication & Session State Management",
      "Dynamic AI-based technical interview question generator",
      "Persistent database schema for candidate interview histories",
      "Clean, interactive dashboard built with Streamlit"
    ],
    category: "Backend"
  },
  {
    id: "ecommerce-website",
    title: "E-Commerce Website",
    description: "A full-featured digital shopping storefront displaying product grids, administrative dashboard panels, and modular shopping carts.",
    longDescription: "This e-commerce application combines a Flask back-end database and a modular React frontend. It supports full product catalog management, a real-time shopping cart session management, user authentication, and a complete admin panel for managing product inventories.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "Flask", "React", "PostgreSQL", "User Authentication", "Product Management", "Shopping Cart", "Admin Dashboard"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    features: [
      "Modular shopping cart state updates",
      "Responsive user product catalogs",
      "Admin panel control module to create, update, or remove stock items",
      "Relational database integration for storing transaction and customer logs"
    ],
    category: "Fullstack"
  },
  {
    id: "qr-verification",
    title: "QR Employee Verification System",
    description: "A database-driven employee verification system using dynamic QR codes and scanned entry status verification interfaces.",
    longDescription: "A security and verification system that generates unique, dynamic QR codes linked to employee database records in PostgreSQL. Scanners can parse the codes in real-time, matching details against secure endpoints. Includes an administration panel to view logs and register staff members.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "Flask", "PostgreSQL", "QR Code Generation", "Scan Verification", "Admin Panel"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    features: [
      "Dynamic QR code generator linked to database indices",
      "Immediate scan status checking and verification matches",
      "Administrative overview logs showing entry times and dates",
      "Lightweight, responsive layouts for scanners and administrative users"
    ],
    category: "Backend"
  }
];

// Omitted fictional job history as requested
export const experience = [];

export const education = [
  {
    id: "edu-1",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "University / College", // Placeholder for actual institution
    period: "2023 - 2026 (Expected)",
    highlights: [
      "Focused on Core Computer Science principles, Data Structures, and Database Management.",
      "Practical specialization in Python development and Web Applications engineering."
    ]
  }
];
