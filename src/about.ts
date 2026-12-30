// Everything on the About Me page except the opening lines, which are in content/posts/about-me.md.
// To add a picture, save it in src/assets/about/, import it
// at the top of this file (like the logos below) and set `logo` or `badge` to it.
// Logos are shown as circles, so use a square picture with nothing important in the corners.
import type { ImageMetadata } from 'astro';
import amii from './assets/about/amii.png';
import aiPractitioner from './assets/about/aws-ai-practitioner.png';
import cloudPractitioner from './assets/about/aws-cloud-practitioner.png';
import genAiDeveloper from './assets/about/aws-genai-developer.png';
import mlEngineer from './assets/about/aws-machine-learning-engineer.png';
import solutionsArchitect from './assets/about/aws-solutions-architect.png';
import bangor from './assets/about/bangor.png';
import bellIntegration from './assets/about/bell-integration.png';
import birmingham from './assets/about/birmingham.png';
import copenhagen from './assets/about/copenhagen.png';
import decoded from './assets/about/decoded.png';
import googleBrain from './assets/about/google-brain.png';
import iceland from './assets/about/iceland.png';
import neuromatch from './assets/about/neuromatch.png';

export const interests: { title: string; text: string }[] = [
  { title: 'Exploring new technologies', text: 'Especially where they bridge the gap between human and machine competencies and intelligence.' },
  { title: 'Data visualisation', text: 'Engaging visuals that condense findings and get them across efficiently.' },
  { title: 'Brain-computer interfaces', text: 'A passionate hobbyist.' },
];

export const certifications: { title: string; date?: string; verify?: string; badge?: ImageMetadata; inProgress?: boolean }[] = [
  {
    title: 'AWS Machine Learning Engineer Associate',
    date: 'September 2026',
    badge: mlEngineer,
    verify: 'https://www.credly.com/badges/98ab143a-0ba3-4368-a293-2528f93865a1/linked_in_profile',
  },
  {
    title: 'AWS AI Practitioner',
    date: 'October 2025',
    badge: aiPractitioner,
    verify: 'https://www.credly.com/badges/599c7e44-cac7-4cff-9c43-1bb1c1e58ace/linked_in_profile',
  },
  {
    title: 'AWS Cloud Practitioner',
    date: 'September 2025',
    badge: cloudPractitioner,
    verify: 'https://www.credly.com/badges/ad864622-ed62-4a98-a955-327cce1fa463/linked_in_profile',
  },
  { title: 'AWS Solutions Architect Associate', badge: solutionsArchitect, inProgress: true },
  { title: 'AWS Generative AI Developer Professional', badge: genAiDeveloper, inProgress: true },
];

/** Most recent first, by end date. The first one gets the biggest circle. */
export const history: { title: string; place: string; dates: string; text?: string; logo?: ImageMetadata; gained: string[] }[] = [
  {
    title: 'Senior AI & ML Instructor',
    place: 'Decoded',
    logo: decoded,
    dates: 'Feb 2026 to now',
    text: 'Teaching Level 6 AI Engineering apprenticeships and AI Accelerator programmes for private clients.',
    gained: ['Curriculum design', 'Live workshops', 'PyTorch, TensorFlow and JAX', 'AWS, Azure and GCP', 'Monitoring and CI/CD'],
  },
  {
    title: 'Technical Trainer (Generative AI & Machine Learning)',
    place: 'Bell Integration',
    logo: bellIntegration,
    dates: 'Feb 2025 to Feb 2026',
    text: 'Upskilling business teams to work with LLMs and foundation models, in theory and in code.',
    gained: ['RAG and agentic AI', 'Transformers and diffusion models', 'AI ethics and trust'],
  },
  {
    title: 'NeuroAI Curriculum Specialist / Team Mentor',
    place: 'Neuromatch',
    logo: neuromatch,
    dates: 'Jan 2025 to Sep 2025',
    text: 'Developing and revising the 2025 NeuroAI course.',
    gained: ['Interactive Python tutorials', 'Biologically plausible learning', 'Linking theory to practice'],
  },
  {
    title: 'Postdoctoral Fellow in Neuroscience & AI (NeuroAI)',
    place: 'Alberta Machine Intelligence Institute',
    logo: amii,
    dates: 'Oct 2022 to Nov 2024',
    text: 'Studying alignment between digital and biological systems.',
    gained: ['Multimodal foundation models', 'Robustness and interpretability', 'Teaching graduate courses', 'Mentoring 12 students'],
  },
  {
    title: 'PhD in Deep Learning & Cognitive Neuroscience',
    place: 'University of Birmingham',
    logo: birmingham,
    dates: 'Aug 2017 to Nov 2022',
    text: 'Research on the intersection of AI and neuroscience.',
    gained: ['Deep learning', 'Cognitive neuroscience', 'ACL 2022 paper on EEG decoding'],
  },
  {
    title: 'Software Engineer Intern',
    place: 'Google Brain (Language Team)',
    logo: googleBrain,
    dates: 'Sep 2018 to Jan 2019',
    text: 'Decoding human brain data with large recurrent and Transformer-based models.',
    gained: ['Multi-GPU training', 'Hybrid RNN/LSTM and CNN models', 'MLOps', 'Test-driven development'],
  },
  {
    title: "Master's in Cognition and Computing",
    place: 'University of Copenhagen',
    logo: copenhagen,
    dates: 'Aug 2015 to Aug 2017',
    gained: ['Using AI to read fMRI scans', 'Vision & language AI models', 'Discrete maths (TA)', 'Statistical and data processing'],
  },
  {
    title: "Master's in Language Technology",
    place: 'University of Iceland / Reykjavík',
    logo: iceland,
    dates: 'Aug 2013 to Aug 2015',
    gained: ['AI for low-resource languages', 'AI for speech applications', 'Data structures & algorithms', 'Programming and AI'],
  },
  {
    title: "Bachelor's in Linguistics",
    place: 'Bangor University',
    logo: bangor,
    dates: 'Sep 2010 to Jul 2013',
    gained: ['Language in the brain', 'Computational linguistics', 'Statistical language analysis'],
  },
];

export const misc: { title: string; text: string }[] = [
  { title: 'Languages', text: 'English (native), Italian (advanced), Icelandic (intermediate) and French (intermediate).' },
  { title: 'Reviewing', text: 'Regular reviewer for ACL, EMNLP, NeurIPS, ICLR and Cosyne, and for journals including TMLR, Nature Computational Science and Nature Machine Intelligence.' },
];
