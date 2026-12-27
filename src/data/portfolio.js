export const profile = {
  name: "Suraksha",
  displayName: "Suraksha",
  role: "BCA Student & Aspiring Full-Stack Developer",
  intro:
    "I'm a BCA student from Udupi building clean, practical websites with React, JavaScript, Python, and MySQL — including the Navonmesh 2K26 college event site.",
  availability: "Open to internships & full-stack roles",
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
  { id: "skills", label: "Skills" },
  { id: "training", label: "Training" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const marqueeTech = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Python",
  "Java",
  "MySQL",
  "C",
  "GitHub",
  "Excel",
  "Canva",
];

export const aboutStats = [
  { value: "8.61", label: "BCA CGPA", detail: "Mangalore University" },
  { value: "3", label: "Web Projects", detail: "React, JS & CSS" },
  { value: "8", label: "Certifications", detail: "Web, Cloud & AI" },
  { value: "90.06%", label: "SSLC Score", detail: "KSEEB Board" },
];

export const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Structure, styling, and interactive UI",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend & Data",
    subtitle: "Core programming and relational storage",
    items: ["Python", "Java", "MySQL", "C"],
  },
  {
    title: "Tools",
    subtitle: "Collaboration, planning, and visuals",
    items: ["GitHub", "Excel", "Canva"],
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
    desc: "Project-based sprint focused on building reusable components, managing state, and updating UI cleanly.",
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
      "Built with a student team for our college fest — reusable React components for event listings, schedules, and smooth navigation.",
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
      "Responsive browser tool that calculates attendance percentage from classes attended vs. total and checks the 75% exam eligibility mark.",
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
      "Multi-section showcase page featuring season overviews and episode cards, built to practice Flexbox grids, hierarchy, and hover states.",
    tech: ["HTML", "CSS", "Flexbox"],
    githubUrl: "https://github.com/surakshamogaveera11-tech",
    liveUrl: "", // Add live URL here when deployed
    screenshotHint: "src/assets/projects/hotd.png",
  },
];

export const education = [
  {
    big: "8.61",
    bigLabel: "CGPA",
    period: "Present",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "IMJ Institution of Science and Commerce, Moodlkatte",
    board: "Mangalore University",
  },
  {
    big: "87.17%",
    bigLabel: "PUC Score",
    period: "2022 – 2024",
    degree: "Pre-University Course (PUC)",
    institution: "Govt PU College, Kundapura",
    board: "Dept. of Pre-University Education Board",
  },
  {
    big: "90.06%",
    bigLabel: "SSLC Score",
    period: "2019 – 2022",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Govt High School, Haklady",
    board: "Karnataka Secondary Education Examination Board",
  },
];

export const training = certifications.map(({ tag, title, desc }) => ({ tag, title, desc }));
export const technicalSkills = skillGroups.flatMap((g) => g.items);
