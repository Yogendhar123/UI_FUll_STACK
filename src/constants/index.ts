import { getExperienceYears } from "../utiles/experience";
import {
  SiReact,
  SiAngular,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  
} from 'react-icons/si';
import { VscAzure } from "react-icons/vsc";
import certBadge from "../assests/claude-certified-associate-foundations.png";
import certFile from "../assests/Claude_Certified_Associate_Foundations_Certificate.pdf";
import scoreReportFile from "../assests/Claude_Certified_Associate_Foundations_Score_Report.pdf";
import devScoreReportFile from "../assests/Claude_Certified_Developer_Foundations_Score_Report.pdf";
import archCertBadge from "../assests/claude-certified-architect-foundations.png";
import archCertFile from "../assests/Claude_Certified_Architect_Foundations_Certificate.pdf";
import archScoreReportFile from "../assests/Claude_Certified_Architect_Foundations_Score_Report.pdf";
import gcpCertBadge from "../assests/google-cloud-associate-cloud-engineer.png";
import gcpCertFile from "../assests/Google_Cloud_Associate_Cloud_Engineer_Certificate.pdf";
import archProCertBadge from "../assests/claude-certified-architect-professional.png";
import archProCertFile from "../assests/Claude_Certified_Architect_Professional_Certificate.pdf";
import archProScoreReportFile from "../assests/Claude_Certified_Architect_Professional_Score_Report.pdf";
import devCertBadge from "../assests/claude-certified-developer-foundations.png";
import devCertFile from "../assests/Claude_Certified_Developer_Foundations_Certificate.pdf";
import azureAiCertBadge from "../assests/azure-ai-apps-agents-developer-associate.png";
import azureAiCertFile from "../assests/Microsoft_Azure_AI_Apps_and_Agents_Developer_Associate_Certificate.pdf";
import agenticCertBadge from "../assests/agentic-ai-business-solutions-architect-expert.png";
import agenticCertFile from "../assests/Microsoft_Agentic_AI_Business_Solutions_Architect_Expert_Certificate.pdf";
import copilotCertImage from "../assests/github-copilot-certificate.webp";
import copilotBadgeImage from "../assests/github-copilot-badge.svg";
import copilotCertFile from "../assests/GitHub_Copilot_Certification.pdf";
const experienceYears = getExperienceYears();

export const tagColorMap = {
  blue: {
    bg: "bg-primary-100",
    text: "text-primary-600",
    darkBg: "dark:bg-primary-900/30",
    darkText: "dark:text-primary-400",
  },
  green: {
    bg: "bg-accent-100",
    text: "text-accent-600",
    darkBg: "dark:bg-accent-900/30",
    darkText: "dark:text-accent-400",
  },
  pink: {
    bg: "bg-primary-100",
    text: "text-primary-600",
    darkBg: "dark:bg-primary-900/30",
    darkText: "dark:text-primary-400",
  },
  violet: {
    bg: "bg-accent-100",
    text: "text-accent-600",
    darkBg: "dark:bg-accent-900/30",
    darkText: "dark:text-accent-400",
  },
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "certifications", title: "Certifications" },
  { id: "contact", title: "Contact" },
];

export const technologies = [
  { name: "HTML 5", color: "#E34F26", proficiency: 100, category: "Frontend" },
  { name: "CSS 3", color: "#1572B6", proficiency: 100, category: "Frontend" },
  { name: "Bootstrap", color: "#7952B3", proficiency: 100, category: "Frontend" },
  { name: "Tailwind CSS", color: "#38B2AC", proficiency: 100, category: "Frontend" },
  { name: "JavaScript", color: "#F7DF1E", proficiency: 80, category: "Frontend" },
  { name: "TypeScript", color: "#3178C6", proficiency: 75, category: "Frontend" },
  { name: "React JS", color: "#61DAFB", proficiency: 100, category: "Frontend" },
  { name: "React Material-UI", color: "#0081CB", proficiency: 100, category: "Frontend" },
  { name: "Angular", color: "#DD0031", proficiency: 75, category: "Frontend" },
  { name: "Redux", color: "#764ABC", proficiency: 100, category: "Frontend" },
  { name: "Node JS", color: "#339933", proficiency: 70, category: "Backend" },
   { name: "Python", color: "#F7DF1E", proficiency: 70, category: "Backend" },
  { name: "MongoDB", color: "#47A248", proficiency: 75, category: "Database" },
  { name: "Azure", color: "#008AD7", proficiency: 70, category: "Cloud & DevOps" },
  { name: "Git", color: "#F05032", proficiency: 85, category: "Tools" },
];

export const experiences = [
  {
    title: "Full-Stack Developer | Azure",
    company_name: "TCS (Tata Consultancy Services)",
    iconBg: "rgb(var(--color-primary-500))",
    date: "Feb 2022 - Present",
    points: [
      "Building and maintaining enterprise-grade web applications using React.js, Angular, Node.js, and modern JavaScript/TypeScript workflows.",
      "Currently leading UI development for McCain's APEX Cloud Service Hub, delivering role-based request, approval, FinOps and cloud-spend dashboards with enterprise sign-in and demo mode.",
      "Leading UI development for a major telecom client using Angular, implementing secure authentication workflows with Azure MSAL and role-based access control.",
      "Integrated AWS Guardrails to provide dynamic feature management, enabling administrators to control UI functionalities directly from the dashboard.",
      "Embedded Power BI dashboards and reports to deliver advanced analytics, enabling stakeholders to track KPIs and operational insights in real time.",
      "Delivered responsive UI solutions for insurance and FMCG clients using ReactJS, Material UI, and custom component architectures, including GPT-powered conversational interfaces.",
      "Designed PDF-data extraction workflows using Python and Streamlit, and integrated processed insights seamlessly into React-based applications.",
      "Developed multiple Angular POCs featuring Generative AI workflows, automation tools, and modern frontend performance optimizations.",
      "Contributed to Indian government digital portals by building scalable React applications with Redux, Bootstrap, and Material UI to support high-traffic user journeys.",
      "Collaborated closely with designers, product owners, and backend teams to deliver performant, accessible, and aesthetically consistent user interfaces.",
      "Implemented responsive design strategies, optimized performance across browsers/devices, and ensured strict adherence to accessibility guidelines.",
      "Actively participated in peer code reviews, improving code quality, standards, and best practices across the team."
    ],
  },
];

export const enterpriseProjects = [
  {
    name: "Indian Government – ECI Portals (NVSP, NGSP, ETPBS)",
    description: "Developed scalable and accessible UIs for key Election Commission of India portals including NVSP, NGSP, and ETPBMS. Built modules for voter services, grievance handling, and secure postal ballot workflows using React, Redux, Bootstrap, and MUI. Optimized performance and resolved live issues for high-traffic government systems used by millions of citizens.",
    tags: [
      { name: "react", color: "blue" },
      { name: "bootstrap", color: "green" },
      { name: "material-ui", color: "pink" },
    ],
    source_code_link: "https://www.eci.gov.in/",
  },
  {
    name: "Insurance Domain – Generali",
    description: "Built responsive insurance workflow UIs using React, Redux, and Material-UI. Integrated GPT-powered conversational agent supporting auto-suggest, PDF intelligence, and policy Q&A. Implemented agentic workflows for classification, policy lookup, claim tracking, and renewal assistance—reducing manual effort by ~40%.",
    tags: [
      { name: "react", color: "blue" },
      { name: "material-ui", color: "green" },
      { name: "genai", color: "pink" },
    ],
    source_code_link: "https://www.generali.com/",
  },
  {
    name: "FMCG – Power BI Embedded Dashboards",
    description: "Integrated Power BI embedded analytics within a React application, enabling interactive dashboards with edit/save modes. Delivered secure deployments on remote servers and improved decision-making by embedding real-time insights, reducing dependency on standalone BI tools.",
    tags: [
      { name: "react", color: "blue" },
      { name: "powerbi", color: "green" },
      { name: "bootstrap", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "Food & Beverage – GenAI Product Intelligence",
    description: "Developed interactive UIs using React and MUI for product suggestions and ingredient insights. Integrated GenAI to perform document extraction, product comparisons, and user-guided chat interactions for customer assistance and product discovery.",
    tags: [
      { name: "react", color: "blue" },
      { name: "genai", color: "green" },
      { name: "material-ui", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "Telecom Client – AI-Enhanced Dashboards & Assistant",
    description: "Developed enterprise-grade Angular UIs with integrated Power BI embedded analytics for KPI dashboards. Built intelligent GPT-based assistants to answer telecom data queries, guide workflows, and enhance reporting—improving user efficiency by 35%.",
    tags: [
      { name: "angular", color: "blue" },
      { name: "powerbi", color: "green" },
      { name: "genai", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "TCS Innovation – Generative & Agentic AI Suite",
    description: "Built 10+ GenAI-driven POCs including price prediction, CAD drawing analysis, PDF intelligence, image generation, resume analysis, and manufacturing guideline lookup. Integrated solutions into React and Angular apps with agentic workflows, multistep reasoning, and automated decision support.",
    tags: [
      { name: "react", color: "blue" },
      { name: "angular", color: "green" },
      { name: "genai", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "Water Utility Copilot – AI-Driven Treatment Optimization",
    description: "Built AI-enabled dashboards for real-time water treatment insights using React, Redux, Tailwind, Recharts, and Python APIs. Implemented ML-driven dosage optimization reducing chemical usage by ~38%. Designed digital log systems replacing manual diaries and integrated Agentic RAG workflows to provide SOP-based actionable guidance to field operators.",
    tags: [
      { name: "react", color: "blue" },
      { name: "redux", color: "green" },
      { name: "python", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "AI Tender Advisor – Agentic AI & Document Intelligence",
    description: "Developed a full Agentic AI system for tender evaluation using React/Angular, Python and RAG pipelines. Implemented clause comparison, conflict detection, corrigendum analysis, and multistep reasoning across documents. Delivered AI-driven Q&A, summarization, and risk assessment—cutting review time by 70%.",
    tags: [
      { name: "angular", color: "blue" },
      { name: "python", color: "green" },
      { name: "genai", color: "pink" },
    ],
    source_code_link: "#",
  },
  {
    name: "McCain Foods – APEX Cloud Service Hub",
    description: "Leading UI development for APEX, McCain's enterprise cloud service hub where teams request, review, approve and track cloud services in one workflow. Building the Azure AD / MSAL sign-in with a demo mode, role-based experiences (Requester, Cloud Architect, Security Architect, CCOE Architect, DevSecOps, Admin), a home dashboard with request, approval and cloud-spend KPIs, service catalog, request tracker, FinOps dashboard and approvals views, with light/dark theming and a collapsible navigation.",
    tags: [
      { name: "react", color: "blue" },
      { name: "msal", color: "green" },
      { name: "azure", color: "pink" },
    ],
    source_code_link: "#",
  },
];

export const personalProjects = [
  {
    name: "EduLearn",
    description: "A comprehensive education management app designed to facilitate course learning and track student progress. It offers separate login systems for students, faculty, and admins.",
    tags: [
      { name: "react", color: "blue" },
      { name: "typescript", color: "green" },
      { name: "TailwindCss", color: "violet" },
    ],
    source_code_link: "https://edulearnapp.netlify.app/",
  },
  {
    name: "Load Matcher",
    description: "An intelligent logistics platform that connects shippers with carriers using a dynamic scoring system. Features advanced algorithms for optimal transport partner matching.",
    tags: [
      { name: "react", color: "blue" },
      { name: "typescript", color: "green" },
      { name: "TailwindCss", color: "violet" },
    ],
    source_code_link: "https://loadmatchapp.netlify.app/",
  },
  {
    name: "Document Comparison",
    description: "The Document Comparison feature automatically scans two versions of a document to identify every insertion, deletion, or modification; organizes each change by page number and shows the original and revised text side-by-side with deep-link navigation.",
    tags: [
      { name: "react", color: "blue" },
      { name: "typescript", color: "green" },
      { name: "TailwindCss", color: "violet" },
    ],
    source_code_link: "https://documencomparsion.netlify.app/",
  },
  {
    name: "StockVision Lite",
    description: "A lightweight stock visualization and analysis demo application that highlights interactive UI, responsive charts, and statistical insights using static sample data. This POC replicates a real-world stock tracking dashboard experience.",
    tags: [
      { name: "react", color: "blue" },
      { name: "typescript", color: "green" },
      { name: "TailwindCss", color: "violet" },
    ],
    source_code_link: "https://stockvisionlite.netlify.app/",
  },
];

export const credlyProfileUrl =
  "https://www.credly.com/users/yogendhar-sri-ram-bolisetti/edit/badges/credly";

export const certifications = [
  {
    title: "Microsoft Certified: GitHub Copilot",
    shortName: "GitHub Copilot",
    issuer: "Microsoft",
    issueDate: "Dec 13, 2026",
    expiryDate: "Dec 14, 2027",
    credentialId: "F5BF18518083CAA",
    certificationNumber: "50B3E4-53F8C7",
    score: "Online verifiable",
    badgeImage: copilotBadgeImage,
    certificatePreviewImage: copilotCertImage,
    credentialUrl: "https://learn.microsoft.com/api/credentials/share/en-us/YogendharBolisetti-7164/F5BF18518083CAA?sharingId=20E0F9020461AC31",
    certificateFile: copilotCertFile,
  },
  {
    title: "Google Cloud Certified - Associate Cloud Engineer",
    shortName: "GCP",
    issuer: "Google Cloud",
    issueDate: "Mar 2023",
    expiryDate: "Sep 2027",
    credentialId: "cbfba5a7a57d44a89694c08f77bc35b5",
    score: "",
    badgeImage: gcpCertBadge,
    credentialUrl:
      "https://www.credly.com/earner/earned/badge/1383eb59-9a06-4225-b64b-288412fb1f34",
    certificateFile: gcpCertFile,
  },
  {
    title: "Claude Certified Associate - Foundations",
    shortName: "Associate",
    issuer: "Anthropic",
    issueDate: "Sep 2026",
    expiryDate: "Sep 2027",
    credentialId: "ANTH516426",
    score: "884 / 1000 (Pass)",
    badgeImage: certBadge,
    credentialUrl:
      "https://www.credly.com/badges/6e9de643-68f8-4bf6-8dd0-853015d972ed",
    certificateFile: certFile,
    scoreReportFile: scoreReportFile,
  },
  {
    title: "Claude Certified Developer - Foundations",
    shortName: "Developer",
    issuer: "Anthropic",
    issueDate: "Oct 2026",
    expiryDate: "Oct 2027",
    credentialId: "ANTH516426",
    score: "985 / 1000 (Pass)",
    badgeImage: devCertBadge,
    credentialUrl:
      "https://www.credly.com/badges/15f80836-0e00-443d-823a-5ad4c2e56e63",
    certificateFile: devCertFile,
    scoreReportFile: devScoreReportFile,
  },
  {
    title: "Claude Certified Architect - Foundations",
    shortName: "Architect",
    issuer: "Anthropic",
    issueDate: "Oct 2026",
    expiryDate: "Oct 2027",
    credentialId: "ANTH516426",
    score: "960 / 1000 (Pass)",
    badgeImage: archCertBadge,
    credentialUrl:
      "https://www.credly.com/badges/a17d432a-85bd-4e6f-8ecb-10fbed2c007c",
    certificateFile: archCertFile,
    scoreReportFile: archScoreReportFile,
  },
  {
    title: "Claude Certified Architect - Professional",
    shortName: "Arch Pro",
    issuer: "Anthropic",
    issueDate: "Oct 2026",
    expiryDate: "Oct 2027",
    credentialId: "ANTH516426",
    score: "943 / 1000 (Pass)",
    badgeImage: archProCertBadge,
    credentialUrl:
      "https://www.credly.com/badges/cfa6c2c6-d7e2-48ff-aeb5-b8d15a535b64",
    certificateFile: archProCertFile,
    scoreReportFile: archProScoreReportFile,
  },
  {
    title: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    shortName: "Azure AI",
    issuer: "Microsoft",
    issueDate: "Nov 2026",
    expiryDate: "Nov 2027",
    credentialId: "82FAD005106268F7",
    score: "",
    badgeImage: azureAiCertBadge,
    credentialUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/YogendharBolisetti-7164/82FAD005106268F7?sharingId=20E0F9020461AC31",
    certificateFile: azureAiCertFile,
  },
  {
    title: "Microsoft Certified: Agentic AI Business Solutions Architect Expert",
    shortName: "Agentic AI",
    issuer: "Microsoft",
    issueDate: "Nov 2026",
    expiryDate: "Nov 2027",
    credentialId: "6FEB309E1738EB77",
    score: "",
    badgeImage: agenticCertBadge,
    credentialUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/YogendharBolisetti-7164/6FEB309E1738EB77?sharingId=20E0F9020461AC31",
    certificateFile: agenticCertFile,
  },
];

export const additionalSkills = [
  "Responsive Design",
  "Cross-Browser Compatibility",
  "Web Accessibility (A11y)",
  "Performance Optimization",
  "RESTful API Integration",
  "UI/UX Implementation",
  "Agile / Scrum Methodology",
  "Azure Active Directory (MSAL Authentication)",
  "Cloud Deployment (Azure)",
  "CI/CD & Git Version Control",
  "Power BI Integration",
  "PDF Data Extraction & Automation",
  "Generative AI Workflows (GPT Integrations)",
  "State Management (Redux, RxJS)",
  "Micro-Frontend Architecture Basics"
];

export const aboutCards = [
  {
    title: "Full-Stack Development",
    description: "Proficient in building scalable, end-to-end web applications using React, Angular, Node.js, Express, and MongoDB."
  },
  {
    title: "UI/UX Engineering",
    description: "Transforming wireframes into polished, high-performance interfaces using modern CSS, responsive design, and component-driven architecture."
  },
  {
    title: "API Integration & Architecture",
    description: "Specialized in REST APIs, MSAL (Azure AD), cloud services, and third-party integrations for secure, seamless ecosystems."
  },
  {
    title: "AI & Automation Workflows",
    description: "Implementing AI-powered features, RAG workflows, and modern data pipelines that enhance UX and business productivity."
  },
  {
    title: "Cloud & Deployment",
    description: "Deploying full-stack apps on Azure with CI/CD, performance tuning, and secure access configurations."
  },
];

export const stats = [
  { value: 8, label: "Enterprise Projects", suffix: "+" },
  { value: 4, label: "Years at TCS", suffix: "+" },
  { value: 10, label: "GenAI POCs", suffix: "+" },
  { value: 5, label: "Domains", suffix: "" },
];

export const profileInfo = {
  name: "Yogendhar Sri Ram",
  role: "Full-Stack Developer | Azure | AI Workflows",
  tagline: "Building scalable React & Angular apps powered by Node, Python, Azure, and modern AI workflows.",
  bio: `Full-stack developer with ${experienceYears} of experience building scalable web applications using React, Angular, Node.js, and Python. I specialize in high-performance UIs, secure Azure-based architectures, and modern AI solutions including RAG pipelines, agentic workflows, and document intelligence systems.`,
  linkedin: "https://in.linkedin.com/in/yogendhar",
  github: "https://github.com/Yogendhar123",
  email: "yogendharbolisetti@gmail.com",
  phone: "+91 9951976339",
  location: "Hyderabad, India",
  resumeLink: "#",
};


export const techOrbitItems = [
  {
    name: 'React',
    icon: SiReact,
    color: '#61DAFB',
  },
  {
    name: 'Angular',
    icon: SiAngular,
    color: '#DD0031',
  },
  {
    name: 'Azure',
    icon: VscAzure,
    color: '#0078D4',
  },
  {
    name: 'Node',
    icon: SiNodedotjs,
    color: '#339933',
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
  },
  {
    name: 'Python',
    icon: SiPython,
    color: '#3776AB',
  },
];

export const floatingBadges = [
  // { icon: "💼", text: `${experienceYears} Years Experience` },
  // { icon: "⚡", text: "Full-Stack Developer" },
  // { icon: "🤖", text: "GenAI Workflows" },
];