const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Certificate = require('../models/Certificate');
const Message = require('../models/Message');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Fallback in-memory profile and fallback datasets when DB is initialising or connecting
const fallbackProfile = {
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

exports.getHealth = (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Samardi Nageswararao Portfolio API',
  });
};

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne().sort({ createdAt: -1 });
    if (!profile) {
      return res.json(fallbackProfile);
    }
    return res.json(profile);
  } catch (error) {
    return res.json(fallbackProfile);
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    if (!projects || projects.length === 0) {
      const { projectsData } = require('../seed');
      return res.json(projectsData);
    }
    return res.json(projects);
  } catch (error) {
    const { projectsData } = require('../seed');
    return res.json(projectsData);
  }
};

exports.createProject = async (req, res) => {
  try {
    const { title, type, timeline, technologies, description, features, sourceUrl, liveUrl, featured, order } = req.body;
    const project = new Project({
      title,
      type: type || 'solo',
      timeline,
      technologies: Array.isArray(technologies) ? technologies : (technologies ? technologies.split(',').map(s => s.trim()) : []),
      description,
      features: Array.isArray(features) ? features : (features ? features.split(',').map(s => s.trim()) : []),
      sourceUrl: sourceUrl || '',
      liveUrl: liveUrl || '',
      featured: Boolean(featured),
      order: Number(order) || 0,
    });
    const saved = await project.save();
    return res.status(201).json(saved);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create project', error: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    if (updates.technologies && !Array.isArray(updates.technologies)) {
      updates.technologies = updates.technologies.split(',').map(s => s.trim());
    }
    if (updates.features && !Array.isArray(updates.features)) {
      updates.features = updates.features.split(',').map(s => s.trim());
    }
    const updated = await Project.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to update project', error: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ message: 'Project deleted successfully', id });
  } catch (error) {
    return res.status(400).json({ message: 'Failed to delete project', error: error.message });
  }
};

exports.getCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find().sort({ isPlaceholder: 1, createdAt: 1 });
    if (!certs || certs.length === 0) {
      const { certificatesData } = require('../seed');
      return res.json(certificatesData);
    }
    return res.json(certs);
  } catch (error) {
    const { certificatesData } = require('../seed');
    return res.json(certificatesData);
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(30);
    if (!messages || messages.length === 0) {
      const { seedInitialMessages } = require('../seed');
      return res.json(seedInitialMessages.map((m, idx) => ({ ...m, _id: `fallback-${idx}`, createdAt: new Date().toISOString() })));
    }
    return res.json(messages);
  } catch (error) {
    const { seedInitialMessages } = require('../seed');
    return res.json(seedInitialMessages.map((m, idx) => ({ ...m, _id: `fallback-${idx}`, createdAt: new Date().toISOString() })));
  }
};

exports.createMessage = async (req, res) => {
  try {
    const { name, text } = req.body;
    const newMsg = new Message({
      name: name.trim(),
      text: text.trim(),
    });
    const saved = await newMsg.save();

    // Broadcast through socket.io if available
    const io = req.app.get('io');
    if (io) {
      io.emit('new_message', saved);
    }

    return res.status(201).json(saved);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to post guestbook note', error: error.message });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Message.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found' });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('delete_message', id);
    }

    return res.json({ message: 'Message deleted successfully', id });
  } catch (error) {
    return res.status(400).json({ message: 'Failed to delete message', error: error.message });
  }
};

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL || 'nagesh@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'AdminSecurePassword123!';

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Support plain matching from env or bcrypt hash
  let match = false;
  if (adminPassword.startsWith('$2a$') || adminPassword.startsWith('$2b$')) {
    match = await bcrypt.compare(password, adminPassword);
  } else {
    match = password === adminPassword;
  }

  if (!match) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { email: adminEmail, role: 'admin' },
    process.env.JWT_SECRET || 'fallback_secret',
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: {
      email: adminEmail,
      role: 'admin',
      name: 'Samardi Nageswararao',
    },
  });
};
