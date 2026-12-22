import profileImageAsset from '../assets/Portfolio/ravi-profile.jpg';
import tamizhanSkillsCertificate from '../assets/Portfolio/certificates/tamizhan-skills-certificate.jpg';
import eagleHiTechInternshipLetter from '../assets/Portfolio/certificates/eagle-hitech-internship-letter.jpg';
import customerEngagementCertificate from '../assets/Portfolio/certificates/SkillsBuild___Customer_Engagement__Problem_Solving_and_Process_Controls_Badge20250124-25-i9i5va.jpg';
import joyOfComputingCertificate from '../assets/Portfolio/certificates/The Joy of Computing using Python.jpg';
import pythonBeginnersCertificate from '../assets/Portfolio/certificates/Hire3x-Certificate-Python - Beginners-Ravi Krishna.jpg';
import iotCertificate from '../assets/Portfolio/certificates/Introduction to Internet of Things.jpg';
import machineLearningCertificate from '../assets/Portfolio/certificates/Introduction to Machine Learning (1).jpg';
import mongodbCertificate from '../assets/Portfolio/certificates/magodb certificate.jpg';
import cyberSimulationCertificate from '../assets/Portfolio/certificates/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_gPBQ4Aa9K34ZkQ5i2_1754238874119_completion_certificate.jpg';
import participationCertificate from '../assets/Portfolio/certificates/Ravi Krishna -certificate.jpg';
import cert17 from '../assets/Portfolio/certificates/certificate_17f24bd7-9785-45ae-b761-e39edd41d370.jpg';
import cert6d from '../assets/Portfolio/certificates/certificate_6d8a8b1c-728e-4b22-85c2-e6767bb3fd7c.jpg';
import certBe0 from '../assets/Portfolio/certificates/certificate_be0dfee2-2417-45c1-a4ea-71ccbc3a80a1.jpg';
import ibmDesignCertificate from '../assets/Portfolio/certificates/IBMDesign20250811-31-fpzfcf.jpg';

// Default / seed data for Ravi Krishna A R's portfolio.
// This is loaded into localStorage on first run and rendered by every
// section component (Hero, About, Skills, Projects, etc. via useData()).
// There is no admin UI in this build — to change content, edit the
// values below and they'll flow through the whole site automatically.

export const STORAGE_KEY = 'ravi_portfolio_data_v1';
export const DATA_VERSION = 9;

export const profileImage = profileImageAsset;
export const certificateImages = {
  'ce-1': tamizhanSkillsCertificate,
  'ce-2': cyberSimulationCertificate,
  'ce-3': customerEngagementCertificate,
  'ce-4': iotCertificate,
  'ce-5': machineLearningCertificate,
  'ce-6': mongodbCertificate,
  'ce-7': customerEngagementCertificate,
  'ce-8': joyOfComputingCertificate,
  'ce-9': participationCertificate,
  'ce-10': eagleHiTechInternshipLetter,
  'ce-11': cert17,
  'ce-12': cert6d,
  'ce-13': certBe0,
  'ce-14': pythonBeginnersCertificate,
  'ce-15': ibmDesignCertificate,
};

export function makeThumb(title, startColor = '#ef4444', endColor = '#0f172a') {
  const label = String(title || 'Portfolio').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${startColor}"/>
          <stop offset="100%" stop-color="${endColor}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="660" cy="120" r="130" fill="rgba(255,255,255,0.12)"/>
      <circle cx="180" cy="420" r="180" fill="rgba(255,255,255,0.08)"/>
      <rect x="60" y="60" width="680" height="380" rx="32" fill="rgba(0,0,0,0.12)" stroke="rgba(255,255,255,0.16)"/>
      <text x="400" y="275" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="52" fill="white" letter-spacing="2">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const defaultData = {
  version: DATA_VERSION,

  profile: {
    name: 'Ravi Krishna A R',
    title: 'AI & Data Science Student',
    tagline: 'Building intelligent systems, data-driven solutions, and modern digital experiences.',
    image: profileImage,
    resumeUrl: '', // empty = "Resume coming soon" on the Hero button
  },

  about: {
    text:
      "I'm a final-year B.Tech student in Artificial Intelligence & Data Science, currently exploring how machine learning and data-driven systems can solve real problems. My interests span Artificial Intelligence, Machine Learning, Data Science, Data Analytics, Python, and modern web technologies — I like building things end to end, from the model to the interface.",
    currentlyLearning: ['Deep Learning Foundations', 'Advanced SQL', 'React & Modern Web Development'],
    interests: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Analytics', 'Python', 'Web Development'],
  },

  skills: [
    { id: 'sk-1', category: 'Programming', name: 'Python', level: 'Intermediate' },
    { id: 'sk-2', category: 'Programming', name: 'Java', level: 'Familiar' },
    { id: 'sk-3', category: 'Programming', name: 'SQL', level: 'Familiar' },

    { id: 'sk-4', category: 'Data Science', name: 'Pandas', level: 'Intermediate' },
    { id: 'sk-5', category: 'Data Science', name: 'NumPy', level: 'Intermediate' },
    { id: 'sk-6', category: 'Data Science', name: 'Scikit-learn', level: 'Intermediate' },
    { id: 'sk-7', category: 'Data Science', name: 'Matplotlib', level: 'Familiar' },

    { id: 'sk-8', category: 'Machine Learning', name: 'Regression', level: 'Intermediate' },
    { id: 'sk-9', category: 'Machine Learning', name: 'Classification', level: 'Intermediate' },
    { id: 'sk-10', category: 'Machine Learning', name: 'Feature Engineering', level: 'Familiar' },
    { id: 'sk-11', category: 'Machine Learning', name: 'Model Evaluation', level: 'Familiar' },

    { id: 'sk-12', category: 'AI', name: 'Computer Vision', level: 'Familiar' },
    { id: 'sk-13', category: 'AI', name: 'AI Applications', level: 'Familiar' },

    { id: 'sk-14', category: 'Web Development', name: 'HTML', level: 'Intermediate' },
    { id: 'sk-15', category: 'Web Development', name: 'CSS', level: 'Intermediate' },
    { id: 'sk-16', category: 'Web Development', name: 'JavaScript', level: 'Familiar' },
    { id: 'sk-17', category: 'Web Development', name: 'React', level: 'Familiar' },

    { id: 'sk-18', category: 'Tools', name: 'Git', level: 'Intermediate' },
    { id: 'sk-19', category: 'Tools', name: 'GitHub', level: 'Intermediate' },
    { id: 'sk-20', category: 'Tools', name: 'VS Code', level: 'Intermediate' },
    { id: 'sk-21', category: 'Tools', name: 'Streamlit', level: 'Familiar' },
  ],

  projects: [
    {
      id: 'pr-1',
      title: 'EcoCast AI',
      category: 'Machine Learning',
      featured: true,
      description:
        'AI-powered air quality forecasting system that analyzes pollutant and environmental data to generate future air quality predictions.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
      image: '',
      github: '',
      live: '',
    },
    {
      id: 'pr-2',
      title: 'AI-Driven Smart Urban Water Demand Forecasting and Decision Support System',
      category: 'Machine Learning',
      featured: true,
      description:
        'Machine-learning-based system designed to forecast urban water demand using historical consumption and climate-related data.',
      technologies: ['Python', 'Machine Learning', 'Pandas', 'Forecasting'],
      image: '',
      github: '',
      live: '',
    },
    {
      id: 'pr-3',
      title: 'CricketIQ',
      category: 'WEB DEVELOPMENT',
      featured: false,
      description: 'Cricket Players Statistics Manager: a web app for managing and viewing cricket player statistics.',
      technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
      image: '',
      github: 'https://github.com/ravivishnu793-arch/Cricket-IQ',
      live: 'https://cricket-iq-rho.vercel.app',
    },
    {
      id: 'pr-4',
      title: 'Hand Gesture Controlled Mouse Pro',
      category: 'COMPUTER VISION',
      featured: false,
      description: 'Control a Windows PC with hand gestures from a webcam. MediaPipe hand tracking turns gestures into cursor movement, left, right and double clicks, and scrolling. Optional voice commands handle clicks, scrolling, opening a few apps, and controlling the app. A dashboard provides a live webcam preview, guided calibration, and a test mode that never moves the real mouse.',
      technologies: ['Python', 'MediaPipe', 'OpenCV', 'PyAutoGUI', 'CustomTkinter', 'Computer Vision'],
      image: '',
      github: 'https://github.com/ravivishnu793-arch/Hand-Gesture-Controlled-Mouse-Pro',
      live: 'https://github.com/ravivishnu793-arch/Hand-Gesture-Controlled-Mouse-Pro',
    },
    {
      id: 'pr-5',
      title: 'Revexon AI Chatbot',
      category: 'Artificial Intelligence',
      featured: false,
      description:
        'Intelligent AI-powered chatbot that understands user queries, generates contextual responses, and delivers an interactive conversational experience.',
      technologies: ['Python', 'Artificial Intelligence', 'NLP', 'Chatbot'],
      image: '',
      github: 'https://github.com/ravivishnu793-arch/revexon-ai-chatbot',
      live: 'https://revexon-ai-chatbot.onrender.com/',
    },
  ],

  caseStudy: {
    projectTitle: 'EcoCast AI',
    kicker: 'FEATURED CASE STUDY',
    headline: 'From raw data to useful decisions.',
    description:
      'EcoCast AI is an air-quality forecasting system that analyzes pollutant and environmental data to generate future air-quality predictions through a practical Streamlit dashboard.',
    process: [
      { step: '01', title: 'Data cleaning and feature preparation' },
      { step: '02', title: 'Forecasting model experimentation' },
      { step: '03', title: 'Interactive dashboard delivery' },
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    approach: [
      'Explored and cleaned pollutant and environmental features',
      'Prepared data for model training and evaluation',
      'Compared practical machine-learning approaches',
      'Presented predictions through a simple user interface',
    ],
  },

  education: [
    {
      id: 'ed-1',
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      institution: "St. Peter's College of Engineering and Technology, Chennai",
      period: '2023 – 2027',
      description:
        'Pursuing a B.Tech focused on Artificial Intelligence, Machine Learning, Data Science, and software development, with hands-on learning in programming, data analysis, algorithms, and emerging AI technologies.',
    },
    {
      id: 'ed-2',
      degree: 'Higher Secondary Schooling',
      institution: 'Excel Matric Hr Sec School',
      period: '2021 – 2023',
      description:
        'Completed Higher Secondary Education in the Bio-Mathematics stream, with Mathematics, Physics, Chemistry, and Biology. Developed strong analytical and problem-solving skills that led to my interest in Artificial Intelligence and Data Science.',
    },
  ],

  experience: [
    {
      id: 'ex-1',
      role: 'Analyst Trainee Intern',
      company: 'Eagle-HiTech Softclou Pvt Ltd',
      duration: '11 Jun 2026 – 27 Jun 2026',
      location: 'Chennai, India',
      project: 'CMAC',
      technologies: ['Python', 'Data Analysis', 'Machine Learning', 'Software Development'],
      description:
        'Completed an Analyst Trainee internship at Eagle-HiTech Softclou Pvt Ltd, contributing to the CMAC project. Designed and developed coding solutions based on design briefs and promotional specifications while demonstrating self-motivation, fast learning, and reliable on-time delivery.',
    },
    {
      id: 'ex-2',
      role: 'Data Science & Analytics Intern',
      company: 'Tamizhan Skills — RISE Internship Program',
      duration: '01 Jun 2026 – 30 Jun 2026',
      location: '',
      project: `Intern ID: TS-RISE-DSA-202606156 · Issued 06 Jul 2026`,
      technologies: ['Data Science', 'Data Analytics', 'Python', 'Machine Learning'],
      description:
        'Completed the RISE Internship Program in Data Science & Analytics at Tamizhan Skills. Demonstrated dedication and enthusiasm by completing assigned tasks, participating in learning sessions, and contributing to hands-on projects.',
    },
    {
      id: 'ex-3',
      role: 'Cloud Computing & AWS Intern',
      company: 'InternCourse',
      duration: '25 Jun 2025 – 25 Jul 2025',
      location: '',
      project: '30-Day Internship Training Program in Cloud Computing & AWS',
      technologies: ['Cloud Computing', 'AWS', 'Cloud Infrastructure', 'DevOps Fundamentals'],
      description:
        'Successfully completed a 30-day internship training program focused on Cloud Computing and Amazon Web Services (AWS). The internship provided practical exposure to cloud technologies, AWS services, and fundamental concepts involved in deploying and managing cloud-based solutions.',
    },
  ],

  // featured: true items are shown first; only the first 6 render by default on the site ("see more" reveals the rest).
  certificates: [
    {
      id: 'ce-1',
      title: 'Data Science & Analytics Internship',
      organization: 'Tamizhan Skills',
      date: '01 Jun 2026 – 30 Jun 2026',
      credentialId: 'TS-RISE-DSA-2026060156',
      description: 'RISE Internship Program in Data Science & Analytics.',
      topics: ['Data Science', 'Data Analytics'],
      verificationLink: '',
      image: tamizhanSkillsCertificate,
      featured: true,
    },
    {
      id: 'ce-2',
      title: 'Cyber Job Simulation',
      organization: 'Forage · Deloitte',
      date: '03 Aug 2025',
      credentialId: 'TG2Ewcerui7TioPro',
      description: 'Job simulation covering cybersecurity workflows.',
      topics: ['Cybersecurity'],
      verificationLink: '',
      image: cyberSimulationCertificate,
      featured: true,
    },
    {
      id: 'ce-3',
      title: 'Cybersecurity Fundamentals',
      organization: 'IBM SkillsBuild',
      date: '05 Aug 2025',
      credentialId: '',
      description: '',
      topics: ['Cybersecurity'],
      verificationLink: '',
      image: customerEngagementCertificate,
      featured: true,
    },
    {
      id: 'ce-4',
      title: 'Introduction to Internet of Things',
      organization: 'NPTEL',
      date: 'Jul – Oct 2025 (12-week course)',
      credentialId: 'NPTEL25CS147S954005375',
      description: '',
      topics: ['IoT'],
      verificationLink: '',
      image: iotCertificate,
      featured: true,
    },
    {
      id: 'ce-5',
      title: 'Introduction to Machine Learning',
      organization: 'NPTEL',
      date: 'Jan – Apr 2025 (12-week course)',
      credentialId: 'NPTEL25CS46S443303690',
      description: '',
      topics: ['Machine Learning'],
      verificationLink: '',
      image: machineLearningCertificate,
      featured: true,
    },
    {
      id: 'ce-6',
      title: 'MongoDB Developer / Database Certificate',
      organization: 'MongoDB',
      date: '23 Jul 2025',
      credentialId: 'MDB3umw5wca2m',
      description: '',
      topics: ['Databases'],
      verificationLink: '',
      image: mongodbCertificate,
      featured: true,
    },
    {
      id: 'ce-7',
      title: 'Customer Engagement: Problem Solving & Process Controls',
      organization: 'IBM SkillsBuild',
      date: '24 Jan 2025',
      credentialId: '',
      description: '',
      topics: ['Professional Skills'],
      verificationLink: '',
      image: customerEngagementCertificate,
      featured: false,
    },
    {
      id: 'ce-8',
      title: 'The Joy of Computing Using Python',
      organization: 'NPTEL',
      date: 'Jul – Oct 2024 (12-week course)',
      credentialId: 'NPTEL24CS113S756308400',
      description: '',
      topics: ['Python'],
      verificationLink: '',
      image: joyOfComputingCertificate,
      featured: false,
    },
    {
      id: 'ce-9',
      title: 'Pledge Against Drug Abuse Campaign Participation',
      organization: 'Drug Free Tamil Nadu – Mission Management Unit, Government of Tamil Nadu',
      date: '09 Aug 2025',
      credentialId: '',
      description: '',
      topics: ['Community'],
      verificationLink: '',
      image: participationCertificate,
      featured: false,
    },
    {
      id: 'ce-10',
      title: 'Analyst Trainee Internship — CMAC Project',
      organization: 'Eagle-HiTech Softclou Pvt Ltd',
      date: '11 Jun 2026 – 27 Jun 2026',
      credentialId: '',
      description: '',
      topics: ['Internship'],
      verificationLink: '',
      image: eagleHiTechInternshipLetter,
      featured: false,
    },
    {
      id: 'ce-11',
      title: 'AI in Pharma: Transforming Life Sciences Through Technology',
      organization: 'Life Sciences Sector Skill Development Council',
      date: '05 Mar 2026',
      credentialId: '',
      description: '',
      topics: ['AI'],
      verificationLink: '',
      image: cert17,
      featured: false,
    },
    {
      id: 'ce-12',
      title: 'SOAR — AI to Acquire',
      organization: 'HCL Technologies Ltd',
      date: '16 Feb 2026',
      credentialId: '',
      description: '',
      topics: ['AI'],
      verificationLink: '',
      image: cert6d,
      featured: false,
    },
    {
      id: 'ce-13',
      title: 'SOAR — AI to be Aware',
      organization: 'Microsoft',
      date: '04 Feb 2026',
      credentialId: '',
      description: '',
      topics: ['AI'],
      verificationLink: '',
      image: certBe0,
      featured: false,
    },
    {
      id: 'ce-14',
      title: 'Python — Beginners',
      organization: 'Hire3x Training Solutions',
      date: '22 May 2026',
      credentialId: '',
      description: '',
      topics: ['Python'],
      verificationLink: '',
      image: pythonBeginnersCertificate,
      featured: false,
    },
    {
      id: 'ce-15',
      title: 'IBM Design Thinking Essentials',
      organization: 'IBM SkillsBuild',
      date: '11 Aug 2025',
      credentialId: '',
      description: '',
      topics: ['Design Thinking'],
      verificationLink: '',
      image: ibmDesignCertificate,
      featured: false,
    },
  ],

  contact: {
    heading: "Let's Connect",
    mainText: 'Have a project or opportunity?',
    description:
      "I'm interested in Artificial Intelligence, Data Science, Machine Learning and building useful technology. Let's connect and create something meaningful.",
    email: 'ravivishnu793@gmail.com',
    github: 'https://github.com/ravivishnu793-arch',
    linkedin: 'https://www.linkedin.com/in/ravi-krishna-a-r-69785b306',
  },

  settings: {
    resumeUrl: '',
    email: 'ravivishnu793@gmail.com',
    github: 'https://github.com/ravivishnu793-arch',
    linkedin: 'https://www.linkedin.com/in/ravi-krishna-a-r-69785b306',
  },
};
