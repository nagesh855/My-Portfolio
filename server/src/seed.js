const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
require('dotenv').config(); // fallback
const mongoose = require('mongoose');
const Profile = require('./models/Profile');
const Project = require('./models/Project');
const Certificate = require('./models/Certificate');
const Message = require('./models/Message');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

// Section 1 data specifications
const profileData = {
  name: 'Samardi Nageswararao',
  handle: '@nagesh',
  role: 'Full-Stack Developer (MERN)',
  program: 'Aarohan AI Fellowship 2026, Batch 2026',
  location: 'Chinthapalli, Andhra Pradesh, India',
  status: 'Open to full-time roles',
  languages: ['Telugu', 'English', 'Hindi'],
  about: 'Technology enthusiast, learner, creative project builder',
  stats: {
    problemsSolved: 12,
    certificates: 16,
    careerPoints: 12512,
    longestStreakDays: 5,
    rank: 'Master',
    platform: 'CareerEzi',
  },
  github: 'https://github.com/nagesh855/NAGESH855.git',
  education: {
    degree: 'BA (Telugu)',
    institution: 'Government Degree College, Paderu',
    university: 'Andhra University',
    duration: 'May 2019 to May 2022',
    percentage: '75%',
  },
  achievement: {
    title: 'Aarohan Hackathon',
    date: 'Sep 2026',
  },
  skillsVerified: ['HTML', 'CSS', 'JavaScript', 'Python'],
  otherSkills: [
    'SQL',
    'ReactJS',
    'NodeJS',
    'ExpressJS',
    'MongoDB',
    'VS Code',
    'Anti-gravity',
  ],
};

const projectsData = [
  {
    title: 'Employee Directory',
    type: 'Solo project',
    timeline: 'Sep–Oct 2026',
    subtitle: 'Solo project · Sep–Oct 2026',
    technologies: ['ReactJS', 'NodeJS', 'JavaScript', 'CSS', 'HTML'],
    description:
      'Web app to add, update, delete, search and view employee records: ID, name, department, designation, email, phone, profile details.',
    features: [
      'Comprehensive CRUD for employee profile records',
      'Real-time filter and multi-field search (department, name, ID)',
      'Responsive design with dynamic detail modal inspection',
      'Data persistence with RESTful backend integration',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'Participatory Budgeting Platform',
    type: 'Civic tech',
    timeline: '2026',
    subtitle: 'Civic tech',
    technologies: ['Civic tech', 'Full-stack'],
    description:
      'Civic engagement portal allowing citizens to propose and vote on community spending projects with transparent real-time allocation tracking.',
    features: [
      'Citizen budget proposal submission and review flow',
      'Transparent community voting and allocation tracking',
      'Interactive municipal project status dashboard',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 2,
  },
  {
    title: 'Aarogya Drishti',
    type: 'Health tech',
    timeline: '2026',
    subtitle: 'Health tech',
    technologies: ['Health tech', 'Full-stack'],
    description:
      'Healthcare analytics and community health surveillance dashboard with intelligent diagnostic tracking and risk factor visualization.',
    features: [
      'Patient vitals and clinical diagnostic tracking',
      'Visual healthcare risk factor analytics and heatmaps',
      'Real-time telemetry and reporting for medical staff',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 3,
  },
  {
    title: 'Urban Farming',
    type: 'Agri tech',
    timeline: '2026',
    subtitle: 'Agri tech',
    technologies: ['Agri tech', 'Full-stack'],
    description:
      'Smart platform for urban agriculturalists and community crop management with crop rotation calendars and harvest prediction.',
    features: [
      'Crop calendar and nutrient cycle tracking',
      'Harvest prediction and local marketplace connectivity',
      'Soil condition monitoring and community knowledge sharing',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 4,
  },
];

const certificatesData = [
  // 16 Verified by CareerEzi, issued by Fynity Innovations, Nov 2026
  {
    title: 'Generative AI',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-GENAI-2026-01',
    category: 'Artificial Intelligence',
  },
  {
    title: 'Generative AI Fundamentals',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-GENAIFUND-2026-02',
    category: 'AI Concepts',
  },
  {
    title: 'LLM & Transformers',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-LLMTRANS-2026-03',
    category: 'Deep Learning',
  },
  {
    title: 'CSS & Modern Layouts',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-CSS-2026-04',
    category: 'Frontend Engineering',
  },
  {
    title: 'MERN with AI Integration',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-MERNAI-2026-05',
    category: 'Full-Stack Development',
  },
  {
    title: 'Embeddings, Vector Databases & RAG',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-RAGVEC-2026-06',
    category: 'AI Architecture',
  },
  {
    title: 'ReactJS Advanced Architecture',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-REACT-2026-07',
    category: 'Frontend Engineering',
  },
  {
    title: 'NodeJS & Scalable Microservices',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-NODE-2026-08',
    category: 'Backend Engineering',
  },
  {
    title: 'ExpressJS & RESTful API Design',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-EXPRESS-2026-09',
    category: 'Backend Engineering',
  },
  {
    title: 'MongoDB Aggregation & Atlas',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-MONGO-2026-10',
    category: 'Database Systems',
  },
  {
    title: 'JavaScript ES6+ & Asynchronous Systems',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-JS-2026-11',
    category: 'Web Engineering',
  },
  {
    title: 'HTML5 & Semantic Web Standards',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-HTML-2026-12',
    category: 'Web Development',
  },
  {
    title: 'Git, GitHub & CI/CD Workflows',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-GIT-2026-13',
    category: 'DevOps & Tooling',
  },
  {
    title: 'Prompt Engineering & Autonomous Agents',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-PROMPT-2026-14',
    category: 'Applied AI',
  },
  {
    title: 'Full-Stack Security & Authentication',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-AUTH-2026-15',
    category: 'Cybersecurity',
  },
  {
    title: 'Data Structures & Algorithmic Problem Solving',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-DSA-2026-16',
    category: 'Computer Science',
  },
];

const seedInitialMessages = [
  {
    name: 'Aarohan Reviewer',
    text: 'Exciting MERN portfolio! Great work on the Employee Directory architecture.',
  },
  {
    name: 'Fellow Batchmate',
    text: 'Impressive orbit design and live socket feature, Nagesh!',
  },
];

const seedDB = async () => {
  try {
    console.log(`Connecting to MongoDB at: ${MONGO_URI}`);
    await mongoose.connect(MONGO_URI);
    console.log('[MongoDB] Connected successfully for seeding.');

    // 1. Seed Profile
    await Profile.deleteMany({});
    await Profile.create(profileData);
    console.log('✓ Profile seeded successfully.');

    // 2. Seed Projects
    await Project.deleteMany({});
    await Project.insertMany(projectsData);
    console.log(`✓ ${projectsData.length} Projects seeded successfully.`);

    // 3. Seed Certificates
    await Certificate.deleteMany({});
    await Certificate.insertMany(certificatesData);
    console.log(`✓ ${certificatesData.length} Certificates seeded successfully.`);

    // 4. Seed Messages (sample guestbook entries)
    const existingMessages = await Message.countDocuments();
    if (existingMessages === 0) {
      await Message.insertMany(seedInitialMessages);
      console.log('✓ Initial guestbook entries seeded.');
    }

    console.log('\n==========================================');
    console.log('DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('You can edit server/src/seed.js anytime to update your content.');
    console.log('==========================================\n');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = {
  profileData,
  projectsData,
  certificatesData,
  seedInitialMessages,
};
