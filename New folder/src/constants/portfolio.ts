import resume from '../assests/Full_Stack_Developer_Yogendhar_Resume.pdf';

// Professional copy and outcomes transcribed from the bundled resume.
export const identity = {
  name: 'Yogendhar Sri Ram Bolisetti',
  email: 'yogendharbolisetti@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yogendhar-sri-ram-bolisetti-b05396204/',
  github: 'https://github.com/Yogendhar123',
  phone: '+91 9951976339',
  location: 'Hyderabad, India',
  resume,
};

export const navigation = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'];

export const skillGroups = [
  { title: 'Frontend', skills: ['React.js', 'Angular 19', 'Redux', 'TypeScript', 'JavaScript', 'Material UI', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs'] },
  { title: 'AI / Machine learning', skills: ['Agentic AI', 'RAG Workflows', 'LangChain', 'ChatGPT', 'Gemini', 'LLM Integration', 'Document Intelligence'] },
  { title: 'Database', skills: ['MongoDB', 'NoSQL'] },
  { title: 'Cloud & tools', skills: ['Microsoft Azure', 'Azure Web Apps', 'Static Web Apps', 'RBAC', 'MSAL', 'JWT', 'Power BI Embedded', 'Git'] },
];

export const projects = [
  { title: 'AI Tender Advisor', category: 'Agentic AI / Document intelligence', description: 'Multi-step reasoning. Less manual review. Better-informed decisions.', problem: 'Tender evaluation requires comparing clauses, technical specifications and corrigendums across complex documents.', solution: 'Built an Agentic AI POC with conflict detection, clause comparison, citation-backed RAG Q&A, summarization and automated corrigendum impact analysis.', stack: ['React', 'Angular', 'Redux', 'Tailwind CSS', 'Python', 'RAG'], impact: '70% reduction in manual tender review effort', metric: '70%', label: 'less review effort' },
  { title: 'McCain APEX Cloud Service Hub', category: 'Enterprise cloud platform / UI development', description: 'One intelligent hub to request, approve and track cloud services.', problem: 'McCain teams needed a single, governed workspace to request, review, approve and track cloud services and spend.', solution: 'Leading UI development: enterprise sign-in with demo mode, role-based views, request tracker, service catalog, approvals, FinOps and cloud-spend dashboards with light/dark themes.', stack: ['React', 'TypeScript', 'MSAL', 'Azure', 'Tailwind CSS'], impact: 'Ongoing: single request-to-deployment journey with governed approvals and spend visibility.', metric: 'APEX', label: 'cloud service hub' },
  { title: 'Water Treatment Copilot', category: 'UK water utility / AI & ML', description: 'Intelligent assistance for real-world operations.', problem: 'Operators needed better treatment insights, dosage optimization and traceable operational logs.', solution: 'Integrated ML models with SCADA data, built real-time React dashboards, replaced manual diaries with digital logging and added Agentic RAG guidance from SOPs.', stack: ['React', 'Redux', 'Recharts', 'Tailwind CSS', 'Python', 'Agentic RAG'], impact: '38% reduction in water treatment chemical usage', metric: '38%', label: 'less chemical usage' },
  { title: 'FMCG Analytics Dashboard', category: 'Enterprise analytics / Embedded BI', description: 'Business intelligence, brought into the everyday workflow.', problem: 'Client teams needed accessible, customizable reporting inside their enterprise application.', solution: 'Embedded interactive Power BI reports in React with save/edit modes and securely deployed the solution on a remote server.', stack: ['React', 'Redux', 'Material UI', 'Power BI Embedded'], impact: '40% reduction in dashboard development time', metric: '40%', label: 'faster dashboard delivery' },
  { title: 'Telecom AI-Enhanced Dashboard', category: 'Telecom / Analytics & AI assistant', description: 'Clearer insights. More efficient enterprise workflows.', problem: 'Telecom users needed scalable KPI dashboards and assistance navigating data and workflows.', solution: 'Developed Angular enterprise interfaces, embedded Power BI analytics and built intelligent AI assistant chat interfaces.', stack: ['Angular', 'Bootstrap', 'Python', 'Generative AI', 'Power BI Embedded'], impact: '35% improvement in user efficiency', metric: '35%', label: 'better user efficiency' },
  { title: 'AI-Smart Factory Innovation Suite', category: 'TCS POC / Manufacturing', description: 'From operational questions to actionable intelligence.', problem: 'Manufacturing teams needed assistance with issue classification, SOP discovery and root-cause analysis.', solution: 'Developed Generative AI and Agentic AI use cases for manufacturing guidelines and troubleshooting, optimizing LLM workflows with secure document handling.', stack: ['Angular', 'Python', 'Generative AI', 'Agentic AI'], impact: 'Automated issue classification, SOP lookup and root-cause analysis; recognized at TCS Innovasta.', metric: 'AI', label: 'operational intelligence' },
  { title: 'Generali Insurance Platform', category: 'Insurance / Conversational intelligence', description: 'Policy information, made easier to understand and act on.', problem: 'Insurance workflows required responsive interfaces and efficient policy-document query resolution.', solution: 'Built React interfaces, a GPT conversational assistant, PDF intelligence for structured extraction and agentic request classification.', stack: ['React', 'Redux', 'Material UI', 'Python', 'GPT / LLMs'], impact: 'Accelerated query resolution by 40%', metric: 'GPT', label: 'document intelligence' },
  { title: 'Indian Government Portals', category: 'ECI / Public digital services', description: 'Accessible digital services, built for scale.', problem: 'NVSP, NGSP and ETPBMS needed responsive, reliable user interfaces for large-scale citizen services.', solution: 'Developed reusable React interfaces, rigorously tested high-traffic journeys and resolved critical production issues.', stack: ['React', 'Redux', 'Material UI', 'Bootstrap'], impact: 'Responsive government portals serving millions of users.', metric: 'ECI', label: 'public digital services' },
];

export const achievements = [
  { value: 35, label: 'UI performance improvement' },
  { value: 40, label: 'Backend efficiency improvement' },
  { value: 50, label: 'Increased AI feature adoption' },
  { value: 38, label: 'Less water treatment chemical usage' },
  { value: 70, label: 'Less tender review time' },
];