export const profile = {
  name: "Suraksha",
  displayName: "Suraksha",
  role: "BCA student & aspiring full-stack developer",
  intro:
    "I'm a BCA student from Udupi, Karnataka. I build web pages and small apps with React, JavaScript, Python, and MySQL — including the Navonmesh 2K26 website for my college fest.",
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
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "training", label: "Training" },
  { id: "contact", label: "Contact" },
];

export const aboutParagraphs = [
  "I'm currently pursuing my Bachelor of Computer Applications (BCA) at IMJ Institution of Science and Commerce, Moodlkatte, under Mangalore University. Most of my coursework and free time go into web development, programming fundamentals, and databases.",
  "I like building things that solve small, everyday problems — like an attendance calculator for checking exam eligibility, or working with a student team to ship the Navonmesh 2K26 college event website using React and GitHub.",
  "I'm from Hemmadi in Kundapura Taluk, Udupi District. I speak Kannada and English, and I'm looking for an internship or entry-level full-stack role where I can keep learning from real projects and teammates.",
];

export const aboutFacts = [
  { value: "8.61", label: "BCA CGPA", note: "Mangalore University · Present" },
  { value: "87.17%", label: "PUC", note: "Govt PU College, Kundapura" },
  { value: "90.06%", label: "SSLC", note: "KSEEB · Govt High School, Haklady" },
  { value: "8", label: "Courses & Training", note: "Full stack, React, Azure & AI" },
];

export const projects = [
  {
    id: "navonmesh",
    title: "Navonmesh 2K26 – College Event Website",
    year: "College Project",
    summary:
      "Built with a student team for our college fest — reusable React components for event listings, schedules, and navigation.",
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Paste your live deployed URL here when ready
    screenshotHint: "src/assets/projects/navonmesh.png",
  },
  {
    id: "attendance",
    title: "Attendance Calculator",
    year: "Personal Project",
    summary:
      "A simple browser tool that calculates attendance percentage from classes attended vs. total and shows whether you meet the 75% exam requirement.",
    tech: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Paste your live deployed URL here when ready
    screenshotHint: "src/assets/projects/attendance.png",
  },
  {
    id: "hotd",
    title: "House of the Dragon Webpage",
    year: "Layout Practice",
    summary:
      "A multi-section fan page with season overviews and episode cards, built to practice Flexbox layouts, hierarchy, and CSS hover states.",
    tech: ["HTML", "CSS", "Flexbox"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Paste your live deployed URL here when ready
    screenshotHint: "src/assets/projects/hotd.png",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", note: "Semantic markup and accessible page structure" },
      { name: "CSS", note: "Flexbox, Grid, variables, and responsive layouts" },
      { name: "JavaScript", note: "ES6 basics, DOM updates, and form logic" },
      { name: "React.js", note: "Components, props, hooks, and single-page apps" },
    ],
  },
  {
    title: "Backend and Data",
    items: [
      { name: "Python", note: "Scripting, problem solving, and AI basics" },
      { name: "Java", note: "Object-oriented programming fundamentals" },
      { name: "MySQL", note: "Tables, joins, and relational queries" },
      { name: "C", note: "Procedural logic and memory basics from coursework" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub", note: "Repositories, commits, branches, and team work" },
      { name: "Excel", note: "Spreadsheets, formulas, and basic reporting" },
      { name: "Canva", note: "Simple graphics, slides, and layout drafts" },
    ],
  },
];

export const softSkills = [
  "Teamwork",
  "Time management",
  "Patience",
  "Problem solving",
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

// Kept for backward compatibility if anything imports these names
export const training = certifications.map(({ tag, title, desc }) => ({ tag, title, desc }));
export const technicalSkills = skillGroups.flatMap((g) => g.items);
