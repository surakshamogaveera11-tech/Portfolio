export const profile = {
  name: "Suraksha",
  displayName: "Suraksha",
  role: "BCA Student & Aspiring Full-Stack Developer",
  intro:
    "I'm a BCA student from Udupi building clean, practical web apps with React, JavaScript, Python, and MySQL — including the Navonmesh 2K26 college event website.",
  availability: "Open to internships & junior developer roles",
  email: "surakshamogaveera11@gmail.com",
  github: "https://github.com/surakshamogaveera11-tech",
  githubLabel: "github.com/surakshamogaveera11-tech",
  linkedin: "https://linkedin.com/in/suraksha-mogaveera",
  linkedinLabel: "linkedin.com/in/suraksha-mogaveera",
  location: "Hemmadi, Kundapura Taluk, Udupi, Karnataka",
  shortLocation: "Udupi, Karnataka",
  mapUrl: "https://maps.google.com/?q=Hemmadi,Kundapura,Karnataka",
  languages: "Kannada & English",
  college: "IMJ Institution of Science and Commerce, Moodlkatte",
  university: "Mangalore University",
};

export const navLinks = [
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "training", num: "03", label: "Training" },
  { id: "projects", num: "04", label: "Projects" },
  { id: "education", num: "05", label: "Education" },
  { id: "contact", num: "06", label: "Contact" },
];

export const aboutParagraphs = [
  "I'm currently pursuing my Bachelor of Computer Applications (BCA) at IMJ Institution of Science and Commerce, Moodlkatte, affiliated with Mangalore University.",
  "Most of my time goes into learning how web applications fit together — building responsive pages with React.js, writing interactive logic in JavaScript, and working with Python, Java, and MySQL.",
  "I enjoy working on real, useful builds like our student-team website for Navonmesh 2K26 and a simple attendance eligibility calculator for students.",
];

export const aboutStats = [
  { value: "8.61", label: "BCA CGPA", note: "Mangalore Univ." },
  { value: "3", label: "Projects Built", note: "React, JS & CSS" },
  { value: "8", label: "Certifications", note: "Web, Cloud & AI" },
  { value: "90.06%", label: "SSLC Score", note: "KSEEB Board" },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", note: "Semantic markup and accessibility" },
      { name: "CSS", note: "Flexbox, Grid, variables & responsive UI" },
      { name: "JavaScript", note: "ES6+ basics, DOM & interactive state" },
      { name: "React.js", note: "Components, props, hooks & SPAs" },
    ],
  },
  {
    title: "Backend & Data",
    items: [
      { name: "Python", note: "Scripting and problem solving" },
      { name: "Java", note: "Object-oriented programming core" },
      { name: "MySQL", note: "Tables, joins & relational queries" },
      { name: "C", note: "Procedural logic & fundamentals" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub", note: "Version control & team collaboration" },
      { name: "Excel", note: "Spreadsheets & structured data" },
      { name: "Canva", note: "Graphics & quick layout drafts" },
    ],
  },
];

export const softSkills = [
  "Teamwork",
  "Time management",
  "Patience",
  "Problem solving",
];

export const certifications = [
  {
    id: "novitech",
    tag: "Full Stack",
    issuer: "NoviTech R&D Private Limited",
    title: "30-Day MasterClass in Full Stack Development",
    desc: "Covered end-to-end web application structure, frontend workflows, and how the layers connect.",
  },
  {
    id: "reactjs",
    tag: "Frontend",
    issuer: "Hands-On Training Program",
    title: "7-Day Hands-on Training in Web Application Development using React JS",
    desc: "Project-based sprint focused on building components, managing state, and updating UI cleanly.",
  },
  {
    id: "deloitte",
    tag: "Virtual Experience",
    issuer: "Deloitte",
    title: "Deloitte Technology Consulting",
    desc: "Practice exercises in breaking down client requirements and proposing technical solutions.",
  },
  {
    id: "tata",
    tag: "Virtual Experience",
    issuer: "Tata Group",
    title: "Tata Data Analytics",
    desc: "Worked through framing business questions, reading datasets, and presenting findings clearly.",
  },
  {
    id: "azure",
    tag: "Cloud",
    issuer: "Microsoft Learn · FICE",
    title: "Microsoft Azure on Microsoft Learn",
    desc: "Introduction to core cloud services and Azure concepts completed with FICE.",
  },
  {
    id: "nxtwave",
    tag: "Generative AI",
    issuer: "NxtWave",
    title: "Build Your Own Generative AI Model",
    desc: "Short workshop introducing prompt pipelines and prototyping simple generative AI apps.",
  },
  {
    id: "telemedicine",
    tag: "Webinar",
    issuer: "Prof. Chandra R. Bhat",
    title: "Telemedicine Adoption & Machine Learning",
    desc: "Talk on applying machine learning to telemedicine, telecommunications, and transportation planning.",
  },
  {
    id: "softskills",
    tag: "Professional",
    issuer: "Konkan Rail Academy",
    title: "Soft Skill Training",
    desc: "Sessions on clear communication, teamwork, time management, and workplace readiness.",
  },
];

export const projects = [
  {
    id: "navonmesh",
    category: "College Project",
    title: "Navonmesh 2K26 – College Event Website",
    summary:
      "Collaborated with a student team to build the official college fest website using modular React components for event discovery, schedules, and navigation.",
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Add live URL here when deployed
    screenshotHint: "src/assets/projects/navonmesh.png",
  },
  {
    id: "attendance",
    category: "Personal Project",
    title: "Attendance Calculator",
    summary:
      "A responsive browser utility that calculates live attendance percentage from classes attended vs. total and immediately shows exam eligibility against the 75% threshold.",
    tech: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Add live URL here when deployed
    screenshotHint: "src/assets/projects/attendance.png",
  },
  {
    id: "hotd",
    category: "Layout Study",
    title: "House of the Dragon Webpage",
    summary:
      "A multi-section showcase page featuring season summaries and episode cards, built to practice Flexbox grids, visual hierarchy, and hover transitions.",
    tech: ["HTML", "CSS", "Flexbox"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Add live URL here when deployed
    screenshotHint: "src/assets/projects/hotd.png",
  },
];

export const education = [
  {
    period: "Present",
    degree: "Bachelor of Computer Applications (BCA)",
    score: "8.61 CGPA",
    institution: "IMJ Institution of Science and Commerce, Moodlkatte",
    board: "Mangalore University",
  },
  {
    period: "2022 – 2024",
    degree: "Pre-University Course (PUC)",
    score: "87.17%",
    institution: "Govt PU College, Kundapura",
    board: "Dept. of Pre-University Education Board",
  },
  {
    period: "2019 – 2022",
    degree: "Secondary School Leaving Certificate (SSLC)",
    score: "90.06%",
    institution: "Govt High School, Haklady",
    board: "Karnataka Secondary Education Examination Board",
  },
];

export const training = certifications.map(({ tag, title, desc }) => ({ tag, title, desc }));
export const technicalSkills = skillGroups.flatMap((g) => g.items);
