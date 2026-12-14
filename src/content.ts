export const github = 'https://github.com/Amrr13';
export const age = 21;

export const categories = ['All projects', 'AI & ML', 'Web Apps', 'Robotics'] as const;
export type Category = (typeof categories)[number];

type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, 'All projects'>;
  summary: string;
  detail: string;
  tags: string[];
  screenshot?: { src: string; alt: string };
  gallery?: [ProjectScreenshot, ...ProjectScreenshot[]];
};

export const projects: Project[] = [
  {
    id: 'autoweight',
    title: 'AutoWeight',
    category: 'AI & ML',
    summary: 'A machine learning workspace that takes a CSV from data preparation through model training and export.',
    detail: 'Upload a CSV and choose what you want to predict. AutoWeight profiles the data, prepares it for training, and compares candidate models. You can train and validate a model, try predictions on new rows, inspect what drove those predictions, and export the workflow as readable Python.',
    tags: ['Machine learning', 'Tabular data', 'Model selection', 'Explainable AI'],
    screenshot: {
      src: '/projects/autoweight.jpeg',
      alt: 'AutoWeight Data Studio with CSV upload and navigation for model discovery, training, and export',
    },
  },
  {
    id: 'agent-swarm',
    title: 'Multi-AI Agent Swarm',
    category: 'AI & ML',
    summary: 'Four AI agents share the work of planning, researching, building, and testing a Python project.',
    detail: 'The planner breaks a task into steps, the researcher gathers evidence, the coder writes the implementation, and the QA agent runs tests. When tests fail, the workflow can send the code back for revision. The dashboard shows progress and lets users download the resulting code, tests, and research together.',
    tags: ['Agentic AI', 'LangGraph', 'Python', 'Automated testing'],
    screenshot: {
      src: '/projects/swarm.jpeg',
      alt: 'Swarm Studio interface introducing the four-agent workflow',
    },
  },
  {
    id: 'campus-finder',
    title: 'Lost and Found Campus',
    category: 'Web Apps',
    summary: 'A New Mansoura University prototype that helps students report missing items and find likely matches.',
    detail: 'Students post lost or found items and can include photos. The prototype compares reports by item details, location, and time to suggest possible matches. It also demonstrates ownership checks and a pickup flow so students can see how the return process would work.',
    tags: ['Web app', 'Photo analysis', 'Item matching', 'Campus tools'],
    screenshot: {
      src: '/projects/campus-finder.jpeg',
      alt: 'Lost and Found Campus demo feed showing found-item listings and filters',
    },
  },
  {
    id: 'bawaqi',
    title: 'Bawaqi',
    category: 'Web Apps',
    summary: 'A bilingual workshop app for planning plywood cuts and reusing offcuts in mechanical linkages.',
    detail: 'Enter the plywood you have and get a cut layout based on its dimensions. Bawaqi tracks the usable offcuts so you can carry them into Motion Lab to design four-bar or six-bar linkages. The lab compares a mechanism’s predicted path with measured motion so you can see where it departs from the target.',
    tags: ['Cut planning', 'Material reuse', 'Mechanism design'],
    screenshot: {
      src: '/projects/bawaqi.jpeg',
      alt: 'Bawaqi workshop demo showing plywood stock, a desk organizer assembly, and cutting controls',
    },
  },
  {
    id: 'study-coach',
    title: 'AI Study Coach',
    category: 'AI & ML',
    summary: 'A team project that uses lecture materials and quiz results to help Egyptian university students decide what to revise.',
    detail: 'Our team is building a coach that turns lecture materials into summaries and quizzes, then adjusts study plans based on performance. I contribute to the iOS app and work on the student knowledge model, which uses quiz-answer history to estimate mastery by topic and identify where a student needs more practice.',
    tags: ['iOS Developer', 'Data science', 'Student modeling', 'Adaptive learning'],
    gallery: [
      {
        src: '/projects/study-coach-iphone.webp',
        alt: 'Study Coach iPhone chat with suggested prompts, upload and quiz shortcuts, and navigation tabs',
        caption: 'Study Coach on iPhone',
        width: 621,
        height: 1350,
      },
      {
        src: '/projects/study-coach-onboarding.webp',
        alt: 'Study Coach iPhone onboarding in Arabic explaining how to upload a lecture',
        caption: 'Arabic onboarding',
        width: 621,
        height: 1350,
      },
      {
        src: '/projects/study-coach-watch.webp',
        alt: 'Study Coach on Apple Watch showing daily study progress and a data structures topic',
        caption: 'Daily plan on Apple Watch',
        width: 374,
        height: 446,
      },
    ],
  },
  {
    id: 'e3raab',
    title: 'Arabic Grammar Analyzer',
    category: 'AI & ML',
    summary: 'An Arabic grammar analyzer that breaks a sentence down word by word.',
    detail: 'Built with a team at New Mansoura University, e3raab uses natural language processing to identify the grammatical roles of words in Arabic text, a practice known as iʿrāb.',
    tags: ['Arabic NLP', 'Machine learning'],
  },
  {
    id: 'exam-detector',
    title: 'Online Exam Monitoring',
    category: 'AI & ML',
    summary: 'A machine learning project exploring signals for online exam review.',
    detail: 'The project explores behavioral patterns, keystroke dynamics, and facial recognition as inputs for flagging activity for review during online exams.',
    tags: ['Computer vision', 'Deep learning'],
  },
  {
    id: 'ev3',
    title: 'EV3 Competition Robot',
    category: 'Robotics',
    summary: 'A LEGO Mindstorms EV3 robot built for FIRST LEGO League.',
    detail: 'I developed and programmed an EV3 robot with the team that placed first in the project category at Egypt’s FIRST LEGO League.',
    tags: ['LEGO Mindstorms', 'Robot programming'],
  },
];

export const skills = [
  {
    title: 'Data science & ML',
    items: [
      'Data analysis',
      'Machine learning',
      'Mathematical modeling',
      'Deep learning',
      'Computer vision',
      'NLP (Arabic & English)',
      'Agentic AI',
      'RAG systems',
    ],
  },
  { title: 'Programming & tools', items: ['iOS Developer', 'Python', 'SQL', 'PyTorch', 'Keras', 'Git', 'GitHub', 'C++', 'HTML', 'CSS'] },
  { title: 'Robotics & collaboration', items: ['LEGO Mindstorms EV3', 'IoT', 'Sensors', 'Automation', 'Team supervision', 'Project management'] },
];

type Experience = {
  company: string;
  title?: string;
  periods: string[];
};

export const experience: Experience[] = [
  {
    company: 'Gulf Agency Company (GAC)',
    title: 'IT Department Summer Training',
    periods: ['Summer 2023', 'Summer 2024', 'Summer 2025', 'Summer 2026'],
  },
  {
    company: 'Alexandria Mineral Oils Company (AMOC)',
    periods: ['16–27 August 2026'],
  },
];

export type Credential = {
  title: string;
  issuer: string;
  image?: string;
  pdf?: string;
  period?: string;
};

export const credentials: Credential[] = [
  { title: 'Machine Learning', issuer: 'National Telecommunication Institute (NTI) & ITIDA', image: '/NTI.jpeg' },
  { title: 'Artificial Intelligence Track', issuer: 'NTI / Huawei Egyptian Talent Academy', image: '/NTI%202.jpeg' },
  {
    title: 'DEPI — AI & Data Science: Microsoft Machine Learning Engineer',
    issuer: 'Digital Egypt Pioneers Program · Ministry of Communications and Information Technology, Egypt',
    period: 'November 2025 – July 2026',
    image: '/depi-certificate.webp',
    pdf: '/depi-certificate.pdf',
  },
  { title: 'Getting Started with Deep Learning', issuer: 'NVIDIA', image: '/nvidia%20.jpeg' },
  { title: 'AI & ML Summer Camp', issuer: 'Sprints × Microsoft', image: '/microsoft.jpeg' },
  { title: 'Building LLM Applications with Prompt Engineering', issuer: 'NVIDIA', image: '/nvidiaLLM.jpeg' },
  { title: 'Transact-SQL Queries Using SQL Server', issuer: 'Mahara-Tech / ITI', image: '/WhatsApp%20Image%202026-03-05%20at%2017.35.46.jpeg' },
];
