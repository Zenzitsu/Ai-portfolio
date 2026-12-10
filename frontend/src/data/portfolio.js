import heroPortrait from '../assets/myphoto.png';
import project1Img from '../assets/project-1.svg';
import project2Img from '../assets/project-2.svg';
import project3Img from '../assets/project-3.svg';

/**
 * Central portfolio content file populated from Siddharth Jha's resume.
 * Replace heroPortrait / project images and exact social URLs when ready.
 */
export const profile = {
  brand: 'Siddharth®',
  name: 'Siddharth Jha',
  firstName: 'SIDDHARTH',
  year: '©2026',
  role: 'Full-Stack & Generative AI Developer',
  tagline:
    'B.TECH MATHEMATICS & COMPUTING AT DTU · BUILDING FAST FULL-STACK APPS, RBAC APIS & RAG-POWERED AI SYSTEMS.',
  aboutPill: 'CODE · ARCHITECTURE · APPLIED AI.',
  aboutHeadline: 'ENGINEERING SCALABLE APIS & AI PRODUCTS',
  aboutBio:
    'Mathematics and Computing undergraduate at Delhi Technological University (CGPA 8.19/10) with hands-on software engineering internship experience at GenieGig. Passionate about backend optimization, secure authentication, and RAG-based generative AI.',
  location: 'Delhi, India',
  availability: 'Open to SWE Internships & Full-Stack / AI Roles',
  email: 'siddharthjha_23mc151@dtu.ac.in',
  photo: heroPortrait, // Replace with your cut-out photo.webp
  resume: '/resume.pdf', // Place your resume.pdf inside frontend/public/
  socials: {
    github: 'https://github.com/Zenzitsu',
    linkedin: 'https://www.linkedin.com/in/siddharth-jha-b389272b6/',
    leetcode: 'https://leetcode.com/u/The_PuppetMaster/',
  },
};

export const stats = [
  {
    label: 'DSA Problems Solved',
    value: 800,
    suffix: '+',
    description: 'Consistent algorithmic problem solving across data structures and competitive programming.',
  },
  {
    label: 'LeetCode Rating',
    value: 1836,
    suffix: '',
    description: 'Ranked in the top 8% globally on LeetCode contests.',
  },
  {
    label: 'DTU CGPA',
    value: 8.19,
    decimals: 2,
    suffix: '',
    description: 'B.Tech in Mathematics and Computing at Delhi Technological University.',
  },
  {
    label: 'API Latency Drop',
    value: 40,
    suffix: '%',
    description: 'Backend performance optimization achieved during SWE internship at GenieGig.',
  },
];

export const techStack = [
  { name: 'React.js', icon: 'SiReact' },
  { name: 'TypeScript', icon: 'SiTypescript' },
  { name: 'FastAPI', icon: 'SiFastapi' },
  { name: 'Python', icon: 'SiPython' },
  { name: 'Node.js', icon: 'SiNodedotjs' },
  { name: 'Express.js', icon: 'SiExpress' },
  { name: 'MongoDB', icon: 'SiMongodb' },
  { name: 'GraphQL', icon: 'SiGraphql' },
  { name: 'Docker', icon: 'SiDocker' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
];

export const projects = [
  {
    id: 'p1',
    title: 'Full-Stack LeetCode Contest Platform',
    category: 'Full-Stack / GraphQL',
    description:
      'Mock contest platform serving 20+ active users with custom contest creation, JWT rotation & rate limiting, automated ingestion of 4,000+ LeetCode problems via cron & 500-record MongoDB batch upserts, and weak-area analytics.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'GraphQL'],
    image: project1Img,
    github: 'https://github.com/Zenzitsu/LeetContest',
    live: 'https://leet-contest.vercel.app/',
    featured: true,
  },
  {
    id: 'p2',
    title: 'AI-Powered Document Intelligence & PDF Chatbot',
    category: 'Generative AI / RAG',
    description:
      'RAG application over PDF & TXT files using 500-char chunking (50-char overlap), 384-dim BAAI/bge-small-en-v1.5 embeddings in Qdrant Cloud, Google Gemini page-level citations, and 4 Dockerized FastAPI REST endpoints.',
    tech: ['Python', 'FastAPI', 'Qdrant', 'Gemini', 'Docker'],
    image: project2Img,
    github: 'https://github.com/Zenzitsu/AI-document-chatbot',
    live: '',
    featured: false,
  },
  {
    id: 'p3',
    title: 'Placement Tracker',
    category: 'Full-Stack / Cloud',
    description:
      'Full-stack placement tracker for managing job applications, assessment deadlines, and interview stages with dual JWT authentication (HttpOnly refresh tokens) and AWS S3 presigned URLs for direct browser-to-cloud resume uploads.',
    tech: ['React.js', 'Express.js', 'MongoDB', 'JWT', 'AWS S3'],
    image: project3Img,
    github: 'https://github.com/Zenzitsu/placement-tracker',
    live: 'https://placement-tracker-navy.vercel.app/',
    featured: false,
  },
];

export const experience = [
  {
    company: 'GenieGig',
    role: 'Software Engineering Intern',
    start: 'May 2026',
    end: 'July 2026',
    location: 'Delhi, India',
    points: [
      'Implemented Role-Based Access Control (RBAC) in TypeScript with User and Admin roles, enforcing role-specific permissions across protected REST APIs and administrative operations.',
      'Optimized backend APIs, reducing API latency by 40% through performance improvements.',
      'Identified and resolved 5+ backend issues by tracing API request/response flows and debugging routing and authentication logic in the staging environment.',
      'Built React.js login components and integrated them with backend authentication APIs for user sign-in and authorization.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Mathematics and Computing',
    institute: 'Delhi Technological University',
    start: 'Aug 2023',
    end: 'May 2027',
    score: 'CGPA 8.19 / 10',
    highlights: 'Mathematics, Computing, Data Structures & Algorithms, Software Engineering',
  },
  {
    degree: 'CBSE Class XII',
    institute: 'School of Excellence, Rohini-17',
    start: '2020',
    end: '2022',
    score: '90.4%',
    highlights: 'Senior Secondary Education',
  },
  {
    degree: 'CBSE Class X',
    institute: 'School of Excellence, Rohini-17',
    start: '2020',
    end: '2022',
    score: '83.4%',
    highlights: 'Secondary Education',
  },
];

export const skills = {
  'Programming Languages': ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
  'Backend Development': [
    'FastAPI',
    'Node.js',
    'Express.js',
    'REST APIs',
    'GraphQL',
    'JWT Authentication',
  ],
  'AI & Generative AI': [
    'LLM Integration',
    'Prompt Engineering',
    'Embeddings',
    'Semantic Search',
    'RAG',
  ],
  Databases: ['MySQL', 'MongoDB', 'Qdrant (Vector Database)'],
  'Frontend Development': ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  'Tools & Platforms': ['Git', 'GitHub', 'Docker', 'Postman'],
};

export const achievements = [
  {
    title: 'LeetCode 1836 Rating · 800+ DSA Solved',
    issuer: 'LeetCode Competitive Programming',
    year: 'Top 8% Globally',
    rating: '1836 Rating',
    quote:
      'Achieved an 1836 rating on LeetCode, placing in the top 8% globally while solving 800+ algorithmic and data-structure problems.',
  },
  {
    title: 'VC Product Demo Videos (Sequoia Capital)',
    issuer: 'Technical Product Presentations',
    year: 'Venture Capital',
    rating: 'Investor Demos',
    quote:
      'Created and edited technical product demonstration videos used in presentations to venture capital investors, including Sequoia Capital.',
  },
  {
    title: 'Assistant Director & Video Editor',
    issuer: 'Pratibimb Films DTU',
    year: 'DTU Society',
    rating: 'Leadership',
    quote:
      'Oversaw creative execution and managed end-to-end post-production workflows for film and media productions at Delhi Technological University.',
  },
];

export const suggestedQuestions = [
  'What did Siddharth do during his GenieGig internship?',
  'Tell me about his RAG PDF Chatbot project',
  'What are his backend and AI skills?',
  'What is his DTU CGPA and LeetCode rating?',
];
