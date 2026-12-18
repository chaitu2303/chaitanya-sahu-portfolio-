export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  period: string;
  score: string;
  division: string;
  status: "Completed" | "Currently Pursuing";
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Internship" | "Training";
  summary: string;
  responsibilities: string[];
  skills: string[];
  certificateFile?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  status: "Active Prototype" | "Completed" | "In Development";
  problem: string;
  solution: string;
  contribution: string;
  architecture: string[];
  features: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  date: string;
  type: "Winner / Runner-up" | "Appreciation" | "Participation" | "Workshop";
  description: string;
  certificateFile: string;
}

export const PROFILE = {
  brand: "CKS.",
  fullName: "Chaitanya Kumar Sahu",
  shortName: "Chaitanya Sahu",
  role: "Computer Science & Engineering Student",
  heroSubtitle: "Full-Stack Developer | Software Engineering Enthusiast",
  heroBio:
    "Building practical web applications and software solutions with a focus on usability, reliability and problem-solving.",
  location: "Visakhapatnam, Andhra Pradesh, India",
  availability: "Open to Software Engineering & Full-Stack Opportunities",
  email: "chaitanyakumarsahu00@gmail.com",
  github: "https://github.com/chaitanyasahu",
  linkedin: "https://www.linkedin.com/in/chaitanya-kumar-sahu/",
  resumeUrl: "/Chaitanya_Sahu_Resume.pdf",
  portraitUrl: "/chaitanya_kumar_sahu.jpg",
};

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech — Computer Science and Engineering",
    institution: "Gayatri Vidya Parishad College for Degree & PG Courses (Autonomous)",
    boardOrUniversity: "Autonomous (Affiliated to Andhra University)",
    period: "2024 – 2027",
    score: "Pursuing",
    division: "Undergraduate",
    status: "Currently Pursuing",
    highlights: [
      "Focusing on full-stack software engineering, data structures, and cybersecurity.",
      "Active participant in Smart India Hackathon and Talent AP Mega Hackathon.",
    ],
  },
  {
    id: "diploma",
    degree: "Diploma — Computer Engineering",
    institution: "Alwardas Polytechnic College, Visakhapatnam",
    boardOrUniversity: "SBTET Andhra Pradesh",
    period: "November 2023",
    score: "67.48%",
    division: "First Class",
    status: "Completed",
    highlights: [
      "Built foundational expertise in C, Python, databases, and web technologies.",
      "Completed practical lab work in networking and software systems.",
    ],
  },
  {
    id: "ssc",
    degree: "SSC — Secondary School Certificate",
    institution: "Andhra Pradesh Board of Secondary Education",
    boardOrUniversity: "BSEAP",
    period: "March 2020",
    score: "587 / 600 (97.83%)",
    division: "First Division",
    status: "Completed",
    highlights: [
      "Achieved 97.83% aggregate with distinction in Mathematics and Science.",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "data-valley",
    role: "Technical Intern",
    organization: "Data Valley",
    location: "Andhra Pradesh",
    period: "27 June 2026",
    type: "Internship",
    summary:
      "Completed structured technical training and project-oriented internship modules with Data Valley.",
    responsibilities: [
      "Completed hands-on technical assignments and practical evaluations.",
      "Applied core programming and software development concepts.",
    ],
    skills: ["Software Development", "Problem Solving"],
    certificateFile: "/certificates/Data Valley.pdf",
  },
  {
    id: "grama-panchayat",
    role: "Digital Operations & Data Verification Intern",
    organization: "Grama Panchayat, Chodavaram",
    location: "Chodavaram, Andhra Pradesh",
    period: "10 May 2026 – 10 June 2026",
    type: "Internship",
    summary:
      "Supported local governance digital operations through structured property tax record verification, assessment data entry, and digital record maintenance.",
    responsibilities: [
      "Assessment data entry and structured record updates.",
      "Property tax record verification across local registers.",
      "Addition and modification of property records.",
      "Digital record maintenance and Panchayat data verification.",
      "Routine administrative support for citizen-facing workflows.",
    ],
    skills: ["Data Verification", "Digital Record Management", "Excel", "Public Administration Workflows"],
    certificateFile: "/certificates/GP Internship.pdf",
  },
  {
    id: "symbiosys",
    role: "Cybersecurity Intern",
    organization: "Symbiosys Technologies",
    location: "Visakhapatnam",
    period: "May 2025 – June 2025",
    type: "Internship",
    summary:
      "Conducted penetration testing on vulnerable virtual machines, identifying misconfigurations and delivering structured risk analysis reports.",
    responsibilities: [
      "Executed network reconnaissance and vulnerability scanning using Nmap and NSE scripts.",
      "Performed controlled exploitation and post-exploitation checks with Metasploit.",
      "Documented findings and remediation steps in structured risk analysis reports.",
    ],
    skills: ["Penetration Testing", "Nmap", "NSE Scripts", "Metasploit", "Risk Analysis"],
    certificateFile: "/certificates/symbiosis_internship_2025.pdf",
  },
  {
    id: "adiroha",
    role: "Cybersecurity / VAPT Intern",
    organization: "Adiroha Solutions (OPC)",
    location: "Remote",
    period: "July 2024 – September 2024",
    type: "Internship",
    summary:
      "Performed Vulnerability Assessment and Penetration Testing (VAPT) on web applications, identifying OWASP Top 10 flaws and recommending mitigations.",
    responsibilities: [
      "Tested web applications for SQL Injection, XSS, and authentication weaknesses.",
      "Evaluated session and token handling against OWASP Top 10 standards.",
      "Prepared actionable remediation recommendations for development teams.",
    ],
    skills: ["VAPT", "OWASP Top 10", "Burp Suite", "SQL Injection", "Secure Token Handling"],
    certificateFile: "/certificates/adiroha_cybersecurity_internship_2024.pdf",
  },
  {
    id: "aog-training",
    role: "Python & Software Training Intern",
    organization: "AOG IT Solutions",
    location: "Visakhapatnam",
    period: "June 2023",
    type: "Internship",
    summary:
      "Completed hands-on technical internship and training in Python programming, C language fundamentals, and software workflows.",
    responsibilities: [
      "Built foundational Python and C programming modules.",
      "Completed structured lab exercises and practical assessments.",
    ],
    skills: ["Python", "C Language", "Problem Solving"],
    certificateFile: "/certificates/AOG Training .pdf",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gramsetu",
    number: "01",
    title: "GramSetu",
    tagline: "Intelligent Excel-to-Portal Assistance Prototype (2026)",
    category: "Civic Tech & Automation Prototype",
    status: "Completed",
    problem:
      "Local administrative staff spend hours manually cross-checking Excel assessment sheets before entering property tax records into government portals.",
    solution:
      "Created an offline-capable assistance prototype that ingests Excel sheets, detects headers, validates rows, stores searchable records in SQLite, and maintains audit logs.",
    contribution:
      "Architected the full prototype independently based on firsthand observations of Panchayat data workflows.",
    architecture: [
      "Excel Upload -> Header Detection",
      "Row Validation & Error Flagging",
      "SQLite Storage + Searchable Dashboard + Audit Logs",
    ],
    features: [
      "Excel import with automatic header detection",
      "Field-level data validation",
      "Searchable local records backed by SQLite",
      "Operational dashboards and audit logs",
    ],
    stack: ["Python", "FastAPI", "SQLite", "React", "TypeScript"],
  },
  {
    id: "raksha-alert",
    number: "02",
    title: "Raksha Alert",
    tagline: "Emergency Safety Alert System (2026)",
    category: "Safety & Mobile-First Web",
    status: "Completed",
    problem:
      "During emergencies, individuals often struggle to quickly broadcast their live location and distress status to trusted contacts without navigating complex menus.",
    solution:
      "Built a rapid-response emergency alert system designed for one-tap SOS triggering, instant alert dispatch, and clear situational visibility.",
    contribution:
      "Designed and engineered the core alert workflow, user interface, and emergency contact dispatch logic.",
    architecture: [
      "Client Trigger -> Instant SOS Payload",
      "Location & Contact Resolution",
      "Alert Dispatch & Status Confirmation",
    ],
    features: [
      "One-tap emergency SOS trigger",
      "Trusted contact management",
      "Real-time status feedback",
      "Clean, high-contrast emergency UI",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
  },
  {
    id: "foodchain",
    number: "03",
    title: "Surplus Food Management",
    tagline: "Surplus Food Management and Donation Platform (2026)",
    category: "Social Impact Platform",
    status: "Completed",
    problem:
      "Edible surplus food from events and kitchens frequently goes to waste due to the lack of a structured, real-time coordination bridge to local NGOs and shelters.",
    solution:
      "Developed a web platform connecting food donors with nearby verified recipients through structured listings, pickup scheduling, and status tracking.",
    contribution:
      "Built the full-stack application flow, donor/recipient dashboards, and database schema.",
    architecture: [
      "Donor Listing -> Availability & Expiry",
      "Recipient Matching & Claim",
      "Pickup Coordination & Closure",
    ],
    features: [
      "Surplus food listing with quantity and freshness window",
      "Role-based donor and recipient views",
      "Claim and pickup status tracking",
    ],
    stack: ["React", "Python", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "facial-recognition",
    number: "04",
    title: "Facial Recognition Management System",
    tagline: "Automated Attendance & Identity Verification (2023)",
    category: "Computer Vision & Python",
    status: "Completed",
    problem:
      "Manual attendance and identity verification processes are time-consuming and prone to proxy entries or human error.",
    solution:
      "Built a Python-based facial recognition management system capable of capturing facial encodings, matching identities in real time, and logging verified records.",
    contribution:
      "Implemented the face detection, encoding pipeline, and local record logging.",
    architecture: [
      "Camera Feed -> Face Detection",
      "Encoding & Identity Matching",
      "Verified Attendance / Record Logging",
    ],
    features: [
      "Real-time face detection and recognition",
      "Automated identity logging",
      "Lightweight local storage",
    ],
    stack: ["Python", "OpenCV", "SQLite"],
  },
];

export const TECH_STACK = [
  {
    category: "Frontend Development",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    items: ["Python", "FastAPI", "Django", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQLite", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    category: "Cybersecurity",
    items: ["Nmap", "Metasploit", "Burp Suite", "OWASP ZAP", "Kali Linux"],
  },
  {
    category: "Development Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "web-design-winner",
    title: "Web Designing — 2nd Winner",
    event: "AAVISHKAR / Technical Fest",
    date: "2025",
    type: "Winner / Runner-up",
    description: "Secured 2nd place in the Web Designing competition for frontend craft and responsive layout execution.",
    certificateFile: "/certificates/Web Designing 2nd Winner.jpg",
  },
  {
    id: "sih-2025",
    title: "Smart India Hackathon — Appreciation",
    event: "Smart India Hackathon (SIH)",
    date: "2025",
    type: "Appreciation",
    description: "Recognized with a Certificate of Appreciation for problem-solving and team contribution in SIH.",
    certificateFile: "/certificates/SIH Appreciation Certificate.pdf",
  },
];

export const ROADMAP_ITEMS = [
  {
    phase: "Completed",
    title: "Core Foundations & Security Internships",
    items: [
      "Diploma in Computer Engineering (First Class)",
      "VAPT & Cybersecurity Internships (Adiroha Solutions, Symbiosys Technologies)",
      "Python, NoSQL, Agile & Software Engineering certifications",
    ],
  },
  {
    phase: "Current",
    title: "Full-Stack Engineering & B.Tech CSE",
    items: [
      "B.Tech CSE at GVPT (Autonomous), 2024–2027",
      "Building GramSetu, Raksha Alert, and modern Next.js / FastAPI systems",
      "Grama Panchayat Digital Operations Internship (May–June 2026)",
    ],
  },
  {
    phase: "Exploring",
    title: "AI Engineering & Quantum Computing",
    items: [
      "Applied AI development tools & LLM-assisted workflows",
      "Quantum Computing fundamentals with Qiskit & IBM Quantum",
      "Cloud-native architectures & automated security testing",
    ],
  },
];
