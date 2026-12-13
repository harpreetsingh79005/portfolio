import { RESUME_DATA } from "../types";

export function getHtmlResumeContent(data: typeof RESUME_DATA): string {
  return `<!DOCTYPE html>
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
}
