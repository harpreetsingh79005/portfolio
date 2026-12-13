export interface Experience {
  role: string;
  organization: string;
  program: string;
  period: string;
  bullets: string[];
}

export interface Project {
  title: string;
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  isUnderDevelopment?: boolean;
  status?: string;
  description: string;
  tags: string[];
  highlight?: string;
}

export interface Education {
  year: string;
  degree: string;
  institution: string;
  specialization?: string;
  grade?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export interface Certification {
  date: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
  credentialId?: string;
}

export interface Leadership {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export const RESUME_DATA = {
  name: "Harpreet Singh",
  title: "B.Tech Computer Science Undergraduate",
  specialization: "Big Data Analytics",
  summary: "B.Tech Computer Science undergraduate specializing in Big Data Analytics at SRM Institute of Science and Technology. Skilled in Python, C++, SQL, Data Analytics, Machine Learning, and Computer Vision, with hands-on experience developing AI-driven applications, data-focused solutions, and full-stack web projects. Actively involved in research, hackathons, and project-based learning, with a strong interest in leveraging technology and data to solve real-world problems.",
  
  socials: {
    github: "https://github.com/harpreetsingh79005",
    linkedin: "https://www.linkedin.com/in/harpreet-singh-b75759335",
    email: "harpreet79005@gmail.com"
  },
  
  achievements: [
    {
      title: "Guidewire Hackathon Finalist",
      desc: "Recognized among top innovators for building GigShield AI, an AI-powered parametric insurance platform."
    },
    {
      title: "Military Computer Vision Research",
      desc: "Leading critical UROP research on YOLOv11 for camouflaged object detection in military monitoring."
    }
  ],

  experience: [
    {
      role: "Research Intern",
      organization: "SRM Institute of Science and Technology",
      program: "Undergraduate Research Opportunities Program (UROP)",
      period: "Jan 2026 – Present",
      bullets: [
        "Leading research on reducing miss detection of camouflaged objects for military monitoring using YOLOv11.",
        "Conducting literature review, dataset preprocessing, model evaluation, performance analysis, and experimentation using computer vision, deep learning, and object detection techniques."
      ]
    }
  ] as Experience[],

  projects: [
    {
      title: "GigShield AI",
      category: "AI-Powered Parametric Insurance Platform",
      status: "Guidewire Hackathon Finalist",
      demoUrl: "https://gig-shield.onrender.com/",
      githubUrl: "https://github.com/harpreetsingh79005/Gig-Shield",
      description: "Built an AI-powered insurance platform for gig workers with automated claims processing, fraud detection, weather-triggered payouts, and risk assessment using React, Node.js, MySQL, JWT, Stripe, and OpenWeather API.",
      tags: ["React", "Node.js", "MySQL", "JWT", "Stripe", "OpenWeather API"]
    },
    {
      title: "AI-Driven Data Analytics & Presentation Automation Platform",
      category: "Ongoing Project",
      status: "Under Development",
      isUnderDevelopment: true,
      description: "Designing a multi-agent AI platform to automate data analytics, dashboard generation, insight extraction, and presentation creation from raw datasets.",
      tags: ["AI Agents", "Data Analytics", "Dashboard Generation", "Automation"]
    },
    {
      title: "Echoes of the Cosmos",
      category: "Interactive Astronomy Platform",
      status: "Live Demo Available",
      demoUrl: "https://harpreetsingh79005.github.io/Echoes-of-the-Cosmos/",
      description: "Developed an interactive astronomy platform featuring real-time space events, AI-generated content, voice assistance, quizzes, and dynamic visualizations.",
      tags: ["React", "AI Integration", "Voice Assistance", "Widgets", "D3.js"]
    },
    {
      title: "Residential Operations Management Platform",
      category: "Full-Stack Operations Platform",
      status: "Live Demo Available",
      demoUrl: "https://residential-operations-platform.vercel.app/",
      githubUrl: "https://github.com/harpreetsingh79005/residential-operations-platform",
      description: "Built a full-stack residential operations platform for workflow automation, resident management, operational tracking, and centralized dashboards.",
      tags: ["React", "Node.js", "Express", "Database Management", "Dashboards"]
    },
    {
      title: "Customer Churn Prediction using Machine Learning",
      category: "Machine Learning / Personal Project",
      status: "Under Development",
      isUnderDevelopment: true,
      description: "Developed a churn prediction model using Python, Pandas, NumPy, and Scikit-learn on a telecom dataset of 7,000+ records, achieving approximately 80% prediction accuracy.",
      tags: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Machine Learning"]
    }
  ] as Project[],

  education: [
    {
      year: "2024 – 2028",
      degree: "B.Tech in Computer Science (Big Data Analytics)",
      institution: "SRM Institute of Science and Technology, Kattankulathur",
      grade: "CGPA: 8.50"
    },
    {
      year: "2023",
      degree: "Class 12",
      institution: "CBSE Board",
      grade: "Completed"
    },
    {
      year: "2021",
      degree: "Class 10",
      institution: "CBSE Board",
      grade: "Completed"
    }
  ] as Education[],

  skills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 85 },
        { name: "C", level: 75 },
        { name: "Java", level: 70 }
      ]
    },
    {
      category: "Databases",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "NoSQL", level: 80 },
        { name: "MongoDB", level: 80 },
        { name: "Oracle", level: 75 }
      ]
    },
    {
      category: "Data Tools & ML",
      skills: [
        { name: "Machine Learning", level: 88 },
        { name: "Computer Vision", level: 85 },
        { name: "Data Analytics", level: 85 },
        { name: "Excel", level: 75 }
      ]
    },
    {
      category: "Web & Cloud Dev",
      skills: [
        { name: "HTML & CSS", level: 88 },
        { name: "Basic JavaScript", level: 82 },
        { name: "Cloud Fundamentals (AWS/OCI)", level: 80 },
        { name: "Data Platforms", level: 78 }
      ]
    },
    {
      category: "Research & Professional",
      skills: [
        { name: "Prompt Engineering", level: 92 },
        { name: "Literature Review", level: 85 },
        { name: "Technical Documentation", level: 85 },
        { name: "Research Methodology", level: 80 },
        { name: "Leadership (NCC)", level: 90 }
      ]
    }
  ] as SkillCategory[],

  certifications: [
    {
      date: "May 2026",
      title: "AWS Certified Machine Learning Engineer – Associate",
      issuer: "Amazon Web Services (AWS)",
      credentialUrl: "https://www.credly.com/badges/02a80eaa-812b-4a50-a225-6ff73f9fa674/public_url",
      credentialId: "02a80eaa-812b-4a50-a225-6ff73f9fa674"
    },
    {
      date: "Apr 2026",
      title: "AWS Certified CloudOps Engineer – Associate",
      issuer: "Amazon Web Services (AWS)",
      credentialUrl: "https://www.credly.com/badges/e0d67531-24b4-4896-92fb-bcde16d14b50/linked_in_profile",
      credentialId: "e0d67531-24b4-4896-92fb-bcde16d14b50"
    },
    {
      date: "Oct 2025",
      title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
      issuer: "Oracle",
      credentialUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=839F974F1EBE452D565656A7DE0C000AEDEB2E9A66408A02FBFED1627A5E9D0B",
      credentialId: "102824446OCI25DSOCP"
    },
    {
      date: "Oct 2025",
      title: "Oracle Data Platform 2025 Certified Foundations Associate",
      issuer: "Oracle",
      credentialUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=839F974F1EBE452D565656A7DE0C000AC7341DB2EBBF642F8D0040F2BFD991FD",
      credentialId: "102824446OCI25DCFA"
    },
    {
      date: "Mar 2026",
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "AWS Academy",
      credentialUrl: "https://www.credly.com/badges/8a7ee4ee-5205-4b73-bd35-ad330da6bbe6/linked_in_profile"
    }
  ] as Certification[],

  leadership: {
    period: "2025 – Present",
    role: "Senior Representative, NCC Air Wing",
    organization: "SRM Institute of Science and Technology (SRMIST)",
    description: "Representing SRMIST as a senior NCC Air Wing representative, coordinating cadet activities, supporting leadership initiatives, and contributing to training, discipline, teamwork, communication, and organizational development programs."
  } as Leadership
};
