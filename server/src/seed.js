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
    type: 'solo',
    timeline: 'Sep to Oct 2026',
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
    title: 'Participatory Budgeting Platform for Local Governments',
    type: 'collaborative',
    timeline: '2026',
    technologies: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    description:
      'TODO: Add description for Participatory Budgeting Platform for Local Governments (civic engagement portal allowing citizens to propose and vote on community spending projects).',
    features: [
      'TODO: Feature 1 - Citizen budget proposal submission',
      'TODO: Feature 2 - Transparent voting and allocation tracking',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 2,
  },
  {
    title: 'Aarogya Drishti',
    type: 'innovative',
    timeline: '2026',
    technologies: ['MERN Stack', 'AI Integration', 'REST APIs'],
    description:
      'TODO: Add description for Aarogya Drishti (healthcare analytics and community health surveillance dashboard).',
    features: [
      'TODO: Feature 1 - Patient vitals and diagnostic tracking',
      'TODO: Feature 2 - Visual healthcare risk factor analytics',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 3,
  },
  {
    title: 'Urban Farming',
    type: 'sustainability',
    timeline: '2026',
    technologies: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    description:
      'TODO: Add description for Urban Farming (smart platform for urban agriculturalists and community crop management).',
    features: [
      'TODO: Feature 1 - Crop calendar and nutrient tracking',
      'TODO: Feature 2 - Harvest prediction and marketplace connectivity',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
    liveUrl: '',
    featured: false,
    order: 4,
  },
];

const certificatesData = [
  // 6 Verified by CareerEzi, issued by Fynity Innovations, Nov 2026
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
    category: 'Artificial Intelligence',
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
    title: 'CSS',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: false,
    credentialId: 'FY-CSS-2026-04',
    category: 'Web Development',
  },
  {
    title: 'MERN with AI',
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
    category: 'Artificial Intelligence',
  },
  // 10 Placeholder entries user can easily rename
  {
    title: 'TODO: Certificate 7 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-07',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 8 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-08',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 9 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-09',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 10 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-10',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 11 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-11',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 12 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-12',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 13 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-13',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 14 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-14',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 15 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-15',
    category: 'TODO: Category',
  },
  {
    title: 'TODO: Certificate 16 (Rename me)',
    issuer: 'Fynity Innovations',
    issueDate: 'Nov 2026',
    verifiedBy: 'CareerEzi',
    isPlaceholder: true,
    credentialId: 'TODO-CRED-16',
    category: 'TODO: Category',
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
