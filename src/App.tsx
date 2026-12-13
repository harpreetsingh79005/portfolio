import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  ExternalLink,
  FileDown,
  Briefcase,
  Code,
  GraduationCap,
  Award,
  Trophy,
  Sparkles,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Users,
  CheckCircle,
  Database,
  Terminal,
  FileCode,
  BadgeAlert,
  ArrowRight,
  Printer,
  Clipboard,
  Check,
  FileText
} from "lucide-react";

import { RESUME_DATA } from "./types";
import ParticleBackground from "./components/ParticleBackground";
import TypingEffect from "./components/TypingEffect";
import FadeIn from "./components/FadeIn";
import ResumePrintView from "./components/ResumePrintView";
import { getHtmlResumeContent } from "./components/ResumeHtmlTemplate";

export default function App() {
  const data = RESUME_DATA;
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [activeDevProjectModal, setActiveDevProjectModal] = useState<string | null>(null);

  // Track scroll percentage and active section
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Simple active section highlights
      const sections = ["about", "experience", "projects", "education", "skills", "certifications", "leadership"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= -200 && rect.top <= 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isPrintMode = typeof window !== "undefined" && window.location.search.includes("print=true");

  useEffect(() => {
    if (isPrintMode) {
      const timer = setTimeout(() => {
        window.print();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isPrintMode]);

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const handleDownload = () => {
    setResumeModalOpen(true);
  };

  const triggerDirectPrint = () => {
    window.print();
  };

  const downloadHtmlResume = () => {
    const htmlContent = getHtmlResumeContent(data);
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Harpreet_Singh_Resume.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyHtmlResumeText = () => {
    const htmlContent = getHtmlResumeContent(data);
    navigator.clipboard.writeText(htmlContent).then(() => {
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2500);
    });
  };

  /*
  const downloadHtmlResume_DEPRECATED = () => {
    const htmlContent_DEPRECATED = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resume - Harpreet Singh</title>
  <style>
    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      line-height: 1.5;
      color: #111827;
      max-width: 800px;
      margin: 40px auto;
      padding: 0 20px;
      background-color: #ffffff;
    }
    h1 {
      text-align: center;
      text-transform: uppercase;
      font-size: 28px;
      margin-bottom: 5px;
      color: #111827;
    }
    .subtitle {
      text-align: center;
      font-style: italic;
      color: #4b5563;
      margin-bottom: 15px;
    }
    .contacts {
      text-align: center;
      font-size: 12px;
      color: #374151;
      margin-bottom: 25px;
    }
    .contacts a {
      color: #374151;
      text-decoration: none;
    }
    h2 {
      font-family: sans-serif;
      font-size: 14px;
      font-weight: bold;
      text-transform: uppercase;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 3px;
      margin-top: 25px;
      margin-bottom: 10px;
      color: #1f2937;
      letter-spacing: 0.05em;
    }
    .entry-header {
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      font-size: 13px;
    }
    .entry-subheader {
      font-style: italic;
      color: #4b5563;
      font-size: 12px;
      margin-bottom: 5px;
    }
    p, li {
      font-size: 13px;
      color: #374151;
      text-align: justify;
    }
    ul {
      margin-top: 5px;
      margin-bottom: 10px;
      padding-left: 20px;
    }
    li {
      margin-bottom: 4px;
    }
    .skills-grid {
      font-size: 13px;
    }
    .skills-grid strong {
      color: #111827;
    }
    @media print {
      body {
        margin: 20px;
      }
    }
  </style>
</head>
<body>
  <h1>Harpreet Singh</h1>
  <div class="subtitle">B.Tech Computer Science Undergraduate (Big Data Analytics)</div>
  <div class="contacts">
    ${data.socials.email} &nbsp;|&nbsp; 
    <a href="${data.socials.github}">${data.socials.github.replace("https://", "")}</a> &nbsp;|&nbsp; 
    <a href="${data.socials.linkedin}">${data.socials.linkedin.replace("https://", "").replace("www.", "")}</a>
  </div>

  <h2>Summary</h2>
  <p>B.Tech Computer Science undergraduate specializing in Big Data Analytics at SRM Institute of Science and Technology. Skilled in Python, C++, SQL, Data Analytics, Machine Learning, and Computer Vision, with hands-on experience developing AI-driven applications, data-focused solutions, and full-stack web projects. Actively involved in research, hackathons, and project-based learning, with a strong interest in leveraging technology and data to solve real-world problems.</p>

  <h2>Experience</h2>
  <div class="entry-header">
    <span>Research Intern &ndash; Undergraduate Research Opportunities Program (UROP)</span>
    <span>Jan 2026 – Present</span>
  </div>
  <div class="entry-subheader">SRM Institute of Science and Technology</div>
  <ul>
    <li>Leading research on reducing miss detection of camouflaged objects for military monitoring using YOLOv11.</li>
    <li>Conducting literature review, dataset preprocessing, model evaluation, performance analysis, and experimentation using computer vision, deep learning, and object detection techniques.</li>
  </ul>

  <h2>Projects</h2>
  
  <div class="entry-header" style="margin-top: 10px;">
    <span>GigShield AI &ndash; Parametric Insurance Platform</span>
    <span>Guidewire Hackathon Finalist</span>
  </div>
  <p style="margin: 3px 0 10px 0;">Built an AI-powered insurance platform for gig workers with automated claims processing, fraud detection, weather-triggered payouts, and risk assessment using React, Node.js, MySQL, JWT, Stripe, and OpenWeather API.</p>
  <p style="font-size:11px; margin-top:-5px; color:#555;"><strong>Live Demo:</strong> https://gig-shield.onrender.com/ | <strong>GitHub:</strong> https://github.com/harpreetsingh79005/Gig-Shield</p>

  <div class="entry-header" style="margin-top: 10px;">
    <span>AI-Driven Data Analytics &amp; Presentation Automation Platform</span>
    <span>Under Development</span>
  </div>
  <p style="margin: 3px 0 10px 0;">Designing a multi-agent AI platform to automate data analytics, dashboard generation, insight extraction, and presentation creation from raw datasets.</p>

  <div class="entry-header" style="margin-top: 10px;">
    <span>Echoes of the Cosmos &ndash; Astronomical Platform</span>
    <span>Live Demo Available</span>
  </div>
  <p style="margin: 3px 0 10px 0;">Developed an interactive astronomy platform featuring real-time space events, AI-generated content, voice assistance, quizzes, and dynamic visualizations.</p>
  <p style="font-size:11px; margin-top:-5px; color:#555;"><strong>Live Demo:</strong> https://harpreetsingh79005.github.io/Echoes-of-the-Cosmos/</p>

  <div class="entry-header" style="margin-top: 10px;">
    <span>Residential Operations Management Platform</span>
    <span>Live Demo Available</span>
  </div>
  <p style="margin: 3px 0 10px 0;">Built a full-stack residential operations platform for workflow automation, resident management, operational tracking, and centralized dashboards.</p>
  <p style="font-size:11px; margin-top:-5px; color:#555;"><strong>Live Demo:</strong> https://residential-operations-platform.vercel.app/ | <strong>GitHub:</strong> https://github.com/harpreetsingh79005/residential-operations-platform</p>

  <div class="entry-header" style="margin-top: 10px;">
    <span>Customer Churn Prediction using Machine Learning</span>
    <span>Accuracy: ~80%</span>
  </div>
  <p style="margin: 3px 0 10px 0;">Developed a churn prediction model using Python, Pandas, NumPy, and Scikit-learn on a telecom dataset of 7,000+ records, achieving approximately 80% prediction accuracy.</p>

  <h2>Education</h2>
  <div class="entry-header">
    <span>B.Tech in Computer Science (Big Data Analytics)</span>
    <span>2024 – 2028</span>
  </div>
  <div class="entry-subheader">SRM Institute of Science and Technology, Kattankulathur &nbsp;|&nbsp; CGPA: 8.50</div>

  <div class="entry-header" style="margin-top: 5px;">
    <span>Class 12 &ndash; CBSE Board</span>
    <span>2023</span>
  </div>
  <div class="entry-subheader">Completed</div>

  <div class="entry-header" style="margin-top: 5px;">
    <span>Class 10 &ndash; CBSE Board</span>
    <span>2021</span>
  </div>
  <div class="entry-subheader">Completed</div>

  <h2>Certifications</h2>
  <div class="skills-grid" style="margin-bottom: 4px;">
    <strong>AWS Certified Machine Learning Engineer &ndash; Associate:</strong> May 2026 (Credential ID: 02a80eaa-812b-4a50-a225-6ff73f9fa674)
  </div>
  <div class="skills-grid" style="margin-bottom: 4px;">
    <strong>AWS Certified CloudOps Engineer &ndash; Associate:</strong> Apr 2026 (Credential ID: e0d67531-24b4-4896-92fb-bcde16d14b50)
  </div>
  <div class="skills-grid" style="margin-bottom: 4px;">
    <strong>Oracle Cloud Infrastructure 2025 Certified Data Science Professional:</strong> Oct 2025 (Credential ID: 102824446OCI25DSOCP)
  </div>
  <div class="skills-grid" style="margin-bottom: 4px;">
    <strong>Oracle Data Platform 2025 Certified Foundations Associate:</strong> Oct 2025 (Credential ID: 102824446OCI25DCFA)
  </div>
  <div class="skills-grid" style="margin-bottom: 4px;">
    <strong>AWS Academy Graduate &ndash; Cloud Foundations:</strong> Mar 2026
  </div>

  <h2>Skills</h2>
  <div class="skills-grid" style="margin-bottom: 4px;"><strong>Programming Languages:</strong> Python, C++, C, Java</div>
  <div class="skills-grid" style="margin-bottom: 4px;"><strong>Databases:</strong> MySQL, Oracle, NoSQL, MongoDB</div>
  <div class="skills-grid" style="margin-bottom: 4px;"><strong>Data Tools &amp; ML:</strong> Machine Learning, Computer Vision, Data Analytics, Excel</div>
  <div class="skills-grid" style="margin-bottom: 4px;"><strong>Web &amp; Cloud Dev:</strong> HTML &amp; CSS, Basic JavaScript, Cloud Fundamentals (AWS/OCI), Data Platforms</div>
  <div class="skills-grid" style="margin-bottom: 4px;"><strong>Research &amp; Professional:</strong> Prompt Engineering, Literature Review, Technical Documentation, Leadership (NCC)</div>

  <h2>Leadership</h2>
  <div class="entry-header">
    <span>Senior Representative, NCC Air Wing</span>
    <span>2025 – Present</span>
  </div>
  <div class="entry-subheader">SRM Institute of Science and Technology (SRMIST)</div>
  <p>Representing SRMIST as a senior NCC Air Wing representative, coordinating cadet activities, supporting leadership initiatives, and contributing to training, discipline, teamwork, communication, and organizational development programs.</p>

</body>
</html>`;

  };
  */

  const copyMarkdownResume = () => {
    const text = `# Harpreet Singh
B.Tech Computer Science Undergraduate (Big Data Analytics)
Email: ${data.socials.email} | GitHub: ${data.socials.github.replace("https://", "")} | LinkedIn: ${data.socials.linkedin.replace("https://", "").replace("www.", "")}

## Summary
B.Tech Computer Science undergraduate specializing in Big Data Analytics at SRM Institute of Science and Technology. Skilled in Python, C++, SQL, Data Analytics, Machine Learning, and Computer Vision, with hands-on experience developing AI-driven applications, data-focused solutions, and full-stack web projects. Actively involved in research, hackathons, and project-based learning, with a strong interest in leveraging technology and data to solve real-world problems.

## Experience
Research Intern - Undergraduate Research Opportunities Program (UROP) | SRM Institute of Science and Technology
Jan 2026 - Present
- Leading research on reducing miss detection of camouflaged objects for military monitoring using YOLOv11.
- Conducting literature review, dataset preprocessing, model evaluation, performance analysis, and experimentation using computer vision, deep learning, and object detection techniques.

## Projects
1. GigShield AI - AI-Powered Parametric Insurance Platform (Guidewire Hackathon Finalist)
- Live Demo: https://gig-shield.onrender.com/
- GitHub: https://github.com/harpreetsingh79005/Gig-Shield
- Built an AI-powered insurance platform for gig workers with automated claims processing, fraud detection, weather-triggered payouts, and risk assessment using React, Node.js, MySQL, JWT, Stripe, and OpenWeather API.

2. AI-Driven Data Analytics & Presentation Automation Platform (Ongoing Project - Under Development)
- Designing a multi-agent AI platform to automate data analytics, dashboard generation, insight extraction, and presentation creation from raw datasets.

3. Echoes of the Cosmos (Live Demo Available)
- Live Demo: https://harpreetsingh79005.github.io/Echoes-of-the-Cosmos/
- Developed an interactive astronomy platform featuring real-time space events, AI-generated content, voice assistance, quizzes, and dynamic visualizations.

4. Residential Operations Management Platform (Live Demo Available)
- Live Demo: https://residential-operations-platform.vercel.app/
- GitHub: https://github.com/harpreetsingh79005/residential-operations-platform
- Built a full-stack residential operations platform for workflow automation, resident management, operational tracking, and centralized dashboards.

5. Customer Churn Prediction using Machine Learning (Personal Project - Under Development)
- Developed a churn prediction model using Python, Pandas, NumPy, and Scikit-learn on a telecom dataset of 7,000+ records, achieving approximately 80% prediction accuracy.

## Education
- B.Tech in Computer Science (Big Data Analytics) | SRM Institute of Science and Technology, Kattankulathur (2024 - 2028) -- CGPA: 8.50
- Class 12 | CBSE Board (2023)
- Class 10 | CBSE Board (2021)

## Certifications
- AWS Certified Machine Learning Engineer - Associate (AWS) | May 2026
  Credential ID: 02a80eaa-812b-4a50-a225-6ff73f9fa674
  Verify link: https://www.credly.com/badges/02a80eaa-812b-4a50-a225-6ff73f9fa674/public_url
- AWS Certified CloudOps Engineer - Associate (AWS) | Apr 2026
  Credential ID: e0d67531-24b4-4896-92fb-bcde16d14b50
  Verify link: https://www.credly.com/badges/e0d67531-24b4-4896-92fb-bcde16d14b50/linked_in_profile
- Oracle Cloud Infrastructure 2025 Certified Data Science Professional (Oracle) | Oct 2025
  Credential ID: 102824446OCI25DSOCP
  Verify link: https://catalog-education.oracle.com/ords/certview/sharebadge?id=839F974F1EBE452D565656A7DE0C000AEDEB2E9A66408A02FBFED1627A5E9D0B
- Oracle Data Platform 2025 Certified Foundations Associate (Oracle) | Oct 2025
  Credential ID: 102824446OCI25DCFA
  Verify link: https://catalog-education.oracle.com/ords/certview/sharebadge?id=839F974F1EBE452D565656A7DE0C000AC7341DB2EBBF642F8D0040F2BFD991FD
- AWS Academy Graduate - Cloud Foundations (AWS Academy) | Mar 2026
  Verify link: https://www.credly.com/badges/8a7ee4ee-5205-4b73-bd35-ad330da6bbe6/linked_in_profile

## Skills
- Programming Languages: Python, C++, C, Java
- Databases: MySQL, NoSQL, MongoDB, Oracle
- Data Tools & ML: Machine Learning, Computer Vision, Data Analytics, Excel
- Web & Cloud Dev: HTML & CSS, Basic JavaScript, Cloud Fundamentals (AWS/OCI), Data Platforms
- Research & Professional: Prompt Engineering, Literature Review, Technical Documentation, Leadership (NCC)

## Leadership
Senior Representative, NCC Air Wing | SRM Institute of Science and Technology (SRMIST) (2025 - Present)
Coordinating cadet activities, supporting leadership initiatives, and contributing to training, discipline, teamwork, communication, and organizational development programs.`;

    navigator.clipboard.writeText(text);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 3000);
  };

  const navItems = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Education", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Certifications", id: "certifications" },
    { label: "Leadership", id: "leadership" },
  ];

  const roles = [
    "Computer Science Scholar",
    "Big Data Analytics Specialist",
    "Machine Learning Enthusiast",
    "Computer Vision Researcher",
  ];

  if (isPrintMode) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans select-text">
        {/* Floating print control header (hidden on print) */}
        <div className="sticky top-0 z-50 bg-zinc-900 border-b border-zinc-800 px-6 py-4 print:hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/10">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-tight">Harpreet Singh &mdash; ATS Resume Print Engine</h2>
              <p className="text-[10px] text-zinc-400">Sandbox bypass active. Printer dialog will launch automatically. If blocked, click print below.</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" /> Start Print / Save PDF
            </button>
            <button
              onClick={() => {
                window.location.href = window.location.origin;
              }}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" /> Return to Portfolio
            </button>
          </div>
        </div>

        {/* Beautiful high-fidelity printable resume paper block with shadows */}
        <div className="flex-1 bg-zinc-900 p-4 md:p-8 flex items-start justify-center print:bg-white print:p-0">
          <div className="bg-white text-zinc-900 p-8 md:p-12 shadow-2xl rounded-2xl max-w-[800px] w-full print:shadow-none print:rounded-none select-text border border-zinc-850/50 print:border-none">
            {/* Direct high-fidelity clean copyable rendering of ResumePrintView */}
            <div className="text-center border-b border-zinc-300 pb-4 mb-4">
              <h1 className="text-3xl font-bold uppercase tracking-wide text-zinc-950 mb-1 font-serif">
                {data.name}
              </h1>
              <p className="text-zinc-600 font-medium italic mb-2 text-xs">
                {data.title} &mdash; Specializing in {data.specialization}
              </p>
              <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-700">
                <span>{data.socials.email}</span>
                <span>&middot;</span>
                <span>{data.socials.github.replace("https://", "")}</span>
                <span>&middot;</span>
                <span>{data.socials.linkedin.replace("https://", "").replace("www.", "")}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-805 tracking-wider font-sans">
                Summary
              </h2>
              <p className="text-zinc-700 text-justify text-xs leading-relaxed font-serif">
                {data.summary}
              </p>
            </div>

            {/* Experience */}
            <div className="mb-6 font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-805 tracking-wider font-sans">
                Experience
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={idx} className="mb-3">
                  <div className="flex justify-between font-bold text-xs text-zinc-900">
                    <span>{exp.role} &ndash; {exp.program}</span>
                    <span>{exp.period}</span>
                  </div>
                  <div className="text-xs font-semibold italic text-zinc-600 mb-1">
                    {exp.organization}
                  </div>
                  <ul className="list-disc list-inside text-xs text-zinc-700 space-y-1 pl-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-justify leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="mb-6 font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-805 tracking-wider font-sans font-sans">
                Projects
              </h2>
              <div className="space-y-4">
                {data.projects.map((proj, idx) => (
                  <div key={idx} className="text-xs font-serif">
                    <div className="flex justify-between font-bold text-zinc-900 mb-0.5">
                      <span>{proj.title} {proj.isUnderDevelopment ? "(Under Development)" : ""}</span>
                      <span className="italic font-normal text-zinc-600">{proj.status}</span>
                    </div>
                    <p className="text-zinc-700 text-justify mb-1 leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      <strong>Technologies:</strong> {proj.tags.join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mb-6 font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-850 tracking-wider font-sans">
                Education
              </h2>
              <div className="space-y-2">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-zinc-800">
                    <div>
                      <span className="font-bold text-zinc-900">{edu.degree}</span>
                      <span className="text-zinc-500"> &mdash; {edu.institution}</span>
                    </div>
                    <div className="flex gap-3 text-zinc-700">
                      {edu.grade && <span className="font-semibold">{edu.grade}</span>}
                      <span>{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6 font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-850 tracking-wider font-sans">
                Skills
              </h2>
              <div className="space-y-1.5 text-xs">
                {data.skills.map((cat, idx) => (
                  <div key={idx}>
                    <strong className="text-zinc-900">{cat.category}:</strong>{" "}
                    <span className="text-zinc-700">
                      {cat.skills.map(s => s.name).join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mb-6 font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-850 tracking-wider font-sans">
                Certifications
              </h2>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-zinc-850 font-serif">
                {data.certifications.map((cert, idx) => (
                  <div key={idx} className="flex justify-between items-start animate-fade-in">
                    <div className="text-justify">
                      <strong className="text-zinc-950">{cert.title}</strong> &ndash; {cert.issuer}
                      {cert.credentialId && (
                        <span className="text-zinc-500 text-[11px] block mt-0.5 font-mono">
                          Credential ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                    <span className="text-zinc-500 whitespace-nowrap ml-4 text-right font-mono text-[11px]">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership */}
            <div className="font-serif">
              <h2 className="text-xs font-bold uppercase border-b border-zinc-350 pb-1 mb-2 text-zinc-850 tracking-wider font-sans">
                Leadership & Activities
              </h2>
              <div className="text-xs">
                <div className="flex justify-between font-bold text-zinc-900 mb-1">
                  <span>{data.leadership.role} &ndash; {data.leadership.organization}</span>
                  <span>{data.leadership.period}</span>
                </div>
                <p className="text-zinc-700 text-justify leading-relaxed">
                  {data.leadership.description}
                </p>
              </div>
            </div>

            {/* Print Footer */}
            <div className="text-center text-[10px] text-zinc-400 mt-8 border-t pt-2 font-mono">
              Document generated electronically via Harpreet Singh's Portfolio.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ATS Printable Plain Resume Wrapper */}
      <ResumePrintView />

      {/* Main Interactive Interactive Portfolio Wrapper */}
      <div className="min-h-screen relative text-slate-100 selection:bg-indigo-500 selection:text-white print:hidden">
        {/* Dynamic canvas neural network background */}
        <ParticleBackground />

        {/* Top Scroll Progress Indicator */}
        <div
          className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 z-[100] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
          id="scroll-progress-indicator"
        />

        {/* Sticky Glass Navbar */}
        <nav
          className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/75 border-b border-zinc-900 shadow-xl transition-all"
          id="glass-navbar"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo / Name Mark */}
              <div className="flex-shrink-0 flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/10">
                  <span className="font-mono font-bold text-sm text-white">HS</span>
                </div>
                <span className="font-sans font-bold text-lg text-white ml-1.5 tracking-tight">
                  Harpreet<span className="text-indigo-400">.</span>Singh
                </span>
              </div>

              {/* Desktop Search-Optimized Navigation Menu */}
              <div className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                      activeSection === item.id
                        ? "text-white bg-indigo-600/20 border border-indigo-500/30 shadow-indigo-500/10"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                
                {/* Download PDF Action trigger */}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="ml-4 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-purple-500/10 transition-transform active:scale-95 cursor-pointer"
                  id="navbar-download-btn"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Resume PDF
                </button>
              </div>

              {/* Mobile Menu Action */}
              <div className="flex md:hidden">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-zinc-400 hover:text-white p-1 rounded-md"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile responsive popout drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-lg px-2 pt-2 pb-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-white bg-indigo-500/20 border-l-4 border-indigo-500"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleDownload();
                }}
                className="w-full mt-2 px-4 py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center gap-2"
              >
                <FileDown className="w-4 h-4" />
                Download Resume PDF
              </button>
            </div>
          )}
        </nav>

        {/* MAIN BODY CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
          
          {/* HERO SECTION with TYPING EFFECT & BEST ACHIEVEMENTS */}
          <section id="about" className="pt-8 md:pt-16 max-w-5xl mx-auto">
            <FadeIn>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="hero-layout">
                {/* Left bio column */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  
                  {/* Subtle active state container */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AVAILABLE FOR RESEARCH & PROJECT INTERNSHIPS</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                    Hi, I am <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500">
                      {data.name}
                    </span>
                  </h1>

                  {/* Character typed animation role banner */}
                  <div className="text-xl sm:text-2xl font-mono min-h-[40px] flex items-center justify-center lg:justify-start">
                    <span className="text-zinc-400 mr-2">&gt;</span>
                    <TypingEffect roles={roles} />
                  </div>

                  {/* Summary */}
                  <p className="text-base text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light text-justify md:text-left">
                    {data.summary}
                  </p>

                  {/* Social Profile Anchors + Call to Action Download */}
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="px-6 py-3 font-semibold rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white flex items-center gap-2 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/35 transition-all text-sm transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      id="hero-download-resume"
                    >
                      <FileDown className="w-4.5 h-4.5 animate-[bounce_2s_infinite]" />
                      Download Resume
                    </button>

                    <a
                      href={data.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-blue-400 hover:border-blue-500/30 transition-all hover:bg-zinc-850 transform hover:-translate-y-0.5"
                      aria-label="LinkedIn Profile"
                      id="hero-linkedin"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>

                    <a
                      href={data.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-purple-400 hover:border-purple-500/30 transition-all hover:bg-zinc-850 transform hover:-translate-y-0.5"
                      aria-label="GitHub Profile"
                      id="hero-github"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Right highlight column: "My best achievement prominently in Hero section" */}
                <div className="lg:col-span-5 w-full flex flex-col gap-4 mt-8 lg:mt-0">
                  <div className="text-center lg:text-left mb-1">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold mb-1">
                      Key Highlights & Achievements
                    </h2>
                    <p className="text-zinc-500 text-xs">Major recognition from top institutions & hackathons</p>
                  </div>

                  {data.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-5 shadow-2xl transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5 group text-left"
                    >
                      {/* Gradient border glows */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform">
                          {i === 0 ? <Trophy className="w-6 h-6 text-yellow-500" /> : <Award className="w-6 h-6 text-blue-400" />}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors">
                            {achievement.title}
                          </h3>
                          <p className="text-xs text-zinc-400 leading-relaxed font-light">
                            {achievement.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* CGPA Stat Block */}
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/65 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs text-zinc-500 font-mono">ACADEMIC STANDING</h4>
                        <p className="text-xs text-zinc-300 font-bold">SRM Institute of Science & Tech</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-indigo-400">CGPA</span>
                      <p className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">8.50</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </section>

          {/* EXPERIENCE SECTION */}
          <section id="experience" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <Briefcase className="w-3 h-3 text-indigo-400" />
                  <span>Research & Internship Profile</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Professional Experience
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="max-w-4xl mx-auto">
                {data.experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden rounded-2xl border border-zinc-850 bg-zinc-950/70 p-6 md:p-8 shadow-xl hover:border-indigo-500/20 hover:shadow-indigo-500/5 group transition-all"
                  >
                    {/* Corner gradient backdrop lights */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl pointer-events-none" />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-850 pb-5 mb-5">
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
                          {exp.program}
                        </div>
                        <h3 className="font-extrabold text-lg text-white group-hover:text-indigo-400 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-zinc-400 font-mono">
                          {exp.organization}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs">
                        <Calendar className="w-4 h-4 text-indigo-500/30" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <ul className="space-y-3.5 pl-1">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-3 text-sm text-zinc-300 leading-relaxed text-justify">
                            <span className="text-indigo-500 mt-1.5 font-bold flex-shrink-0">&raquo;</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <Code className="w-3 h-3 text-purple-400" />
                  <span>Interactive Portfolio Modules</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Featured Research & Engineering Projects
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {data.projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-850 bg-zinc-950/70 p-6 shadow-xl transition-all duration-300 hover:border-indigo-500/20 hover:shadow-indigo-500/5 group transform hover:-translate-y-1"
                  >
                    {/* Glowing highlight ring */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl pointer-events-none" />

                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 tracking-wider">
                          {proj.category}
                        </span>
                        {proj.status && (
                          <span className="text-[9px] font-mono uppercase bg-indigo-950/60 border border-indigo-400/20 text-indigo-300 px-2 py-0.5 rounded-md select-none">
                            {proj.status}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-extrabold text-white group-hover:text-indigo-400 transition-colors">
                        {proj.title}
                      </h3>

                      <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                        {proj.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-zinc-900 flex flex-col gap-4">
                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400 shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Outward Interactive Button */}
                      <div className="flex items-center justify-start gap-3 mt-1 text-xs">
                        {proj.isUnderDevelopment ? (
                          <button
                            type="button"
                            onClick={() => setActiveDevProjectModal(proj.title)}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-indigo-950/40 border border-zinc-800/80 hover:border-indigo-500/30 text-indigo-300 hover:text-indigo-200 transition-all text-xs font-mono flex items-center justify-between cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                              Under Active Development
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                          </button>
                        ) : (
                          <>
                            {proj.demoUrl && (
                              <a
                                href={proj.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-300 hover:text-indigo-200 transition-all font-semibold flex items-center gap-1 cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                              </a>
                            )}
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-all font-semibold flex items-center gap-1 cursor-pointer"
                              >
                                <Github className="w-3.5 h-3.5" /> GitHub
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* EDUCATION SECTION */}
          <section id="education" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <GraduationCap className="w-3 h-3 text-blue-400" />
                  <span>Academic Qualifications</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Education Background
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="max-w-3xl mx-auto relative pl-6 border-l border-zinc-800 space-y-8">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="relative group">
                    {/* timeline node icon */}
                    <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 border border-slate-950 group-hover:scale-125 transition-transform" />
                    
                    <div className="bg-zinc-950/60 border border-zinc-850 hover:border-indigo-500/20 shadow-lg rounded-xl p-5 md:p-6 transition-all">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-mono font-bold text-indigo-400">{edu.year}</span>
                        {edu.grade && (
                          <span className="self-start md:self-auto text-[10px] font-mono bg-blue-950/50 border border-blue-500/20 text-blue-300 px-2.5 py-0.5 rounded-md">
                            {edu.grade}
                          </span>
                        )}
                      </div>

                      <h3 className="font-extrabold text-base text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-xs md:text-sm text-zinc-400 mt-1 font-semibold leading-relaxed">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* SKILLS SECTION WITH SKILL PROGRESS BARS */}
          <section id="skills" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <Database className="w-3 h-3 text-indigo-400" />
                  <span>Technical Competence Indicators</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Skills Inventory & Proficiency
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {data.skills.map((categoryBlock, cIdx) => (
                  <div
                    key={cIdx}
                    className="rounded-2xl border border-zinc-850 bg-zinc-950/60 p-5 shadow-lg group hover:border-zinc-800 transition-all"
                  >
                    <h3 className="font-extrabold text-sm text-indigo-400 border-b border-zinc-850 pb-2 mb-4 font-mono uppercase tracking-wider">
                      {categoryBlock.category}
                    </h3>
                    
                    <div className="space-y-4">
                      {categoryBlock.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs font-semibold text-zinc-300">
                            <span>{skill.name}</span>
                            <span className="text-[10px] font-mono text-zinc-500">{skill.level}%</span>
                          </div>
                          
                          {/* Outer standard bar */}
                          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                            {/* Filling slider gradient animation */}
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* CERTIFICATIONS SECTION */}
          <section id="certifications" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <Award className="w-3 h-3 text-orange-400" />
                  <span>Verified Credentials</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Technical Certifications
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
                {data.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden rounded-xl border border-zinc-850 bg-zinc-950/70 p-5 shadow-md hover:border-indigo-500/30 hover:shadow-indigo-500/5 group transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                          <CheckCircle className="w-5 h-5 text-indigo-400" />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 border border-zinc-850 px-2 py-0.5 rounded-md whitespace-nowrap">
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1.5 font-medium leading-relaxed">
                        {cert.issuer}
                      </p>

                      {cert.credentialId && (
                        <div className="mt-2 text-[10px] font-mono text-zinc-500 bg-zinc-900/50 px-2 py-1 rounded border border-zinc-850 select-text">
                          ID: {cert.credentialId}
                        </div>
                      )}
                    </div>

                    {cert.credentialUrl && (
                      <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center">
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 font-sans inline-flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          Verify Credential <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* LEADERSHIP & EXTRA-CURRICULAR ACTIVITIES */}
          <section id="leadership" className="pt-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-1 text-slate-400 bg-slate-900/40 border border-slate-800 text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md mb-2">
                  <Users className="w-3 h-3 text-blue-400" />
                  <span>Leadership Footprint</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Leadership & Extra-Curriculars
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full" />
              </div>

              <div className="max-w-4xl mx-auto">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-850 bg-zinc-950/70 p-6 md:p-8 shadow-xl group hover:border-indigo-500/20 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-5 mb-5">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider font-mono">
                        NCC Air Wing Officer
                      </div>
                      <h3 className="font-extrabold text-lg text-white group-hover:text-indigo-400 transition-colors">
                        {data.leadership.role}
                      </h3>
                      <p className="text-sm font-semibold text-zinc-400 font-mono">
                        {data.leadership.organization}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs">
                      <Calendar className="w-4 h-4 text-indigo-500/30" />
                      <span>{data.leadership.period}</span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed text-justify">
                    {data.leadership.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </section>

        </main>

        {/* COMPREHENSIVE REUSABLE GLASS FOOTER */}
        <footer className="mt-24 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md relative py-12 text-center" id="glass-footer">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex justify-center items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
                <span className="font-mono font-black text-xs text-white">H</span>
              </div>
              <span className="font-sans font-bold text-white text-base tracking-tight">
                Harpreet Singh
              </span>
            </div>

            <p className="text-zinc-500 text-xs max-w-md mx-auto leading-relaxed">
              B.Tech Computer Science undergraduate specializing in Big Data Analytics. 
              Designed as a professional, ATS-compatible interactive portfolio website.
            </p>

            {/* Profile links as explicit links */}
            <div className="flex justify-center gap-4 text-xs font-mono">
              <a
                href={data.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> {data.socials.github.replace("https://", "")}
              </a>
              <span className="text-zinc-800">|</span>
              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" /> {data.socials.linkedin.replace("https://", "").replace("www.", "")}
              </a>
            </div>

            <div className="text-[10px] text-zinc-600 font-mono border-t border-zinc-900/50 pt-6">
              &copy; {new Date().getFullYear()} Harpreet Singh. All rights reserved.
            </div>
          </div>
        </footer>

        {activeDevProjectModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
            <div className="relative max-w-md w-full bg-zinc-900 border border-zinc-850 rounded-2xl p-6 shadow-2xl space-y-4">
              <button
                type="button"
                onClick={() => setActiveDevProjectModal(null)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-2">
                <Terminal className="w-6 h-6" />
              </div>
              
              <h3 className="text-base font-bold text-white font-mono">🚀 Active Development Phase</h3>
              
              <p className="text-zinc-300 text-xs leading-relaxed font-light">
                The project <span className="font-semibold text-indigo-300">"{activeDevProjectModal}"</span> is currently undergoing rigorous design & active development.
              </p>
              
              <p className="text-zinc-400 text-xs leading-relaxed font-light">
                Public Live Hosting & open-source GitHub access are temporarily restricted and will become accessible upon final release. Stay tuned!
              </p>
              
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveDevProjectModal(null)}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                >
                  Confirm & Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {resumeModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md">
            <div className="relative max-w-lg w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                className="absolute top-5 right-5 text-zinc-400 hover:text-white cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <FileText className="w-6 h-6" />
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Resume Downloader &amp; ATS Exporter</h3>
                <p className="text-zinc-400 text-xs mt-1">Select the format that best fits your job application or recruiter sharing needs.</p>
              </div>

              {/* Robust sandbox-bypass print option */}
              <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 mt-0.5">
                    <Printer className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Save as PDF / Standard Print</h4>
                    <p className="text-[11px] text-zinc-450 font-light mt-0.5 leading-relaxed">Recommended path. Opens a print-optimized layout in a clean tab to bypass inline sandbox limits.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 pt-1">
                  <a
                    href={typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}?print=true` : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 text-center rounded-lg bg-gradient-to-r from-blue-650 to-indigo-650 hover:from-blue-550 hover:to-indigo-550 text-white font-mono text-[11px] font-bold tracking-tight shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Open Clean Print View (New Tab) 🔗
                  </a>
                  <button
                    type="button"
                    onClick={triggerDirectPrint}
                    className="py-2 px-3 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-[11px] font-mono transition-all cursor-pointer"
                  >
                    Direct Print
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {/* Option 2: Standalone HTML Resume */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850 hover:border-emerald-500/30 flex items-start justify-between gap-4 transition-all group">
                  <div className="flex items-start gap-3.5 flex-1">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                      <FileCode className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">ATS-Optimized HTML Resume</h4>
                      <p className="text-[11px] text-zinc-500 font-light mt-0.5 leading-relaxed">Pristine offline recruiter-friendly HTML single file resume.</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 items-end leading-none">
                    <button
                      type="button"
                      onClick={downloadHtmlResume}
                      className="py-1.5 px-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-mono cursor-pointer transition-all w-24 text-center"
                    >
                      Download File
                    </button>
                    <button
                      type="button"
                      onClick={copyHtmlResumeText}
                      className="py-1.5 px-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white rounded-lg text-[10px] font-mono cursor-pointer transition-all flex items-center justify-center gap-1 w-24"
                    >
                      {copiedHtml ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Clipboard className="w-3 h-3" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Option 3: Copy Plain Text/Markdown for ATS portals */}
                <button
                  type="button"
                  onClick={copyMarkdownResume}
                  className="w-full p-4 rounded-xl bg-zinc-950/80 hover:bg-zinc-950 border border-zinc-850 hover:border-pink-500/30 flex items-start gap-3.5 text-left transition-all cursor-pointer group relative hover:shadow-lg"
                >
                  <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 group-hover:scale-105 transition-transform mt-0.5">
                    {copiedMarkdown ? <Check className="w-4 h-4 text-pink-300" /> : <Clipboard className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">
                      {copiedMarkdown ? "Copied to Clipboard!" : "Copy Clean ATS Markdown"}
                    </h4>
                    <p className="text-[11px] text-zinc-500 font-light mt-0.5">Structured ATS-friendly plain text outline. Copy &amp; paste directly into application portals.</p>
                  </div>
                  {copiedMarkdown && (
                    <span className="absolute right-4 top-4 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 animate-pulse">
                      Copied!
                    </span>
                  )}
                </button>
              </div>

              <div className="pt-1 text-center font-mono">
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  className="text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                >
                  Close &amp; Return to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
