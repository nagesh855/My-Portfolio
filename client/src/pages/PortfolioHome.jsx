import React, { useState, useEffect } from 'react';
import Typewriter from '../components/Typewriter';
import OrbitHero from '../components/OrbitHero';
import AnimatedCounter from '../components/AnimatedCounter';
import ProjectModal from '../components/ProjectModal';
import {
  fetchProfile,
  fetchProjects,
  fetchCertificates,
  fetchMessages,
  postMessage,
} from '../services/api';

// Distinct project banner gradients and initial letters matching the design reference
const PROJECT_THEMES = [
  {
    // E - Indigo/Blue to Sky Cyan
    gradient: 'linear-gradient(135deg, #4e40f5 0%, #2f80ed 50%, #00c6ff 100%)',
    letter: 'E',
  },
  {
    // P - Coral Pink / Salmon to Warm Amber
    gradient: 'linear-gradient(135deg, #ff4b68 0%, #ff7343 50%, #ffaa2b 100%)',
    letter: 'P',
  },
  {
    // A - Emerald Green to Vibrant Turquoise Teal
    gradient: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #00c4b4 100%)',
    letter: 'A',
  },
  {
    // U - Lime Green to Golden Yellow
    gradient: 'linear-gradient(135deg, #65a30d 0%, #84cc16 45%, #eab308 100%)',
    letter: 'U',
  },
];

const getProjectTheme = (proj, idx) => {
  const initial = proj.title ? proj.title.trim()[0].toUpperCase() : 'P';
  const found = PROJECT_THEMES.find((t) => t.letter === initial);
  if (found) return found;
  return {
    ...PROJECT_THEMES[idx % PROJECT_THEMES.length],
    letter: initial,
  };
};

const DEFAULT_PROJECTS = [
  {
    _id: 'proj-1',
    title: 'Employee Directory',
    subtitle: 'Solo project · Sep–Oct 2026',
    type: 'Solo project',
    timeline: 'Sep–Oct 2026',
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
  },
  {
    _id: 'proj-2',
    title: 'Participatory Budgeting Platform',
    subtitle: 'Civic tech',
    type: 'Civic tech',
    timeline: '2026',
    technologies: ['Civic tech', 'Full-stack'],
    description:
      'Civic engagement portal allowing citizens to propose and vote on community spending projects with transparent real-time allocation tracking.',
    features: [
      'Citizen budget proposal submission and review flow',
      'Transparent community voting and allocation tracking',
      'Interactive municipal project status dashboard',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
  },
  {
    _id: 'proj-3',
    title: 'Aarogya Drishti',
    subtitle: 'Health tech',
    type: 'Health tech',
    timeline: '2026',
    technologies: ['Health tech', 'Full-stack'],
    description:
      'Healthcare analytics and community health surveillance dashboard with intelligent diagnostic tracking and risk factor visualization.',
    features: [
      'Patient vitals and clinical diagnostic tracking',
      'Visual healthcare risk factor analytics and heatmaps',
      'Real-time telemetry and reporting for medical staff',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
  },
  {
    _id: 'proj-4',
    title: 'Urban Farming',
    subtitle: 'Agri tech',
    type: 'Agri tech',
    timeline: '2026',
    technologies: ['Agri tech', 'Full-stack'],
    description:
      'Smart platform for urban agriculturalists and community crop management with crop rotation calendars and harvest prediction.',
    features: [
      'Crop calendar and nutrient cycle tracking',
      'Harvest prediction and local marketplace connectivity',
      'Soil condition monitoring and community knowledge sharing',
    ],
    sourceUrl: 'https://github.com/nagesh855/NAGESH855.git',
  },
];

// 16 distinct gradient color palettes for the running credentials cards
const CERT_PALETTES = [
  {
    gradient: 'linear-gradient(135deg, #4e40f5 0%, #2f80ed 50%, #00c6ff 100%)', // Vibrant Blue / Cyan
    accent: '#2f80ed',
  },
  {
    gradient: 'linear-gradient(135deg, #ff416c 0%, #ff7343 50%, #ffaa2b 100%)', // Coral Pink / Sunset
    accent: '#ff4b68',
  },
  {
    gradient: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #00c4b4 100%)', // Emerald / Teal
    accent: '#059669',
  },
  {
    gradient: 'linear-gradient(135deg, #65a30d 0%, #84cc16 45%, #eab308 100%)', // Lime / Golden Amber
    accent: '#84cc16',
  },
  {
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 50%, #ec4899 100%)', // Violet / Pink
    accent: '#d946ef',
  },
  {
    gradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 50%, #a78bfa 100%)', // Sky Blue / Lavender
    accent: '#0284c7',
  },
  {
    gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #facc15 100%)', // Flame Orange / Gold
    accent: '#ea580c',
  },
  {
    gradient: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 50%, #34d399 100%)', // Teal / Mint
    accent: '#14b8a6',
  },
  {
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 50%, #3b82f6 100%)', // Purple / Indigo
    accent: '#7c3aed',
  },
  {
    gradient: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 50%, #fb7185 100%)', // Crimson Rose
    accent: '#e11d48',
  },
  {
    gradient: 'linear-gradient(135deg, #0891b2 0%, #06b6d4 50%, #38bdf8 100%)', // Ocean Cyan
    accent: '#0891b2',
  },
  {
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #c026d3 100%)', // Deep Indigo / Magenta
    accent: '#7c3aed',
  },
  {
    gradient: 'linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #86efac 100%)', // Bright Green
    accent: '#16a34a',
  },
  {
    gradient: 'linear-gradient(135deg, #ca8a04 0%, #eab308 50%, #fde047 100%)', // Sun Yellow
    accent: '#ca8a04',
  },
  {
    gradient: 'linear-gradient(135deg, #9333ea 0%, #a855f7 50%, #f472b6 100%)', // Royal Purple
    accent: '#9333ea',
  },
  {
    gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)', // Classic Cobalt Blue
    accent: '#2563eb',
  },
];

const getCertInitial = (title) => {
  if (!title) return 'C';
  const clean = title.replace(/^TODO:\s*/i, '').trim();
  const words = clean.split(/\s+/);
  if (words.length >= 2 && words[0].length <= 4) {
    return words[0].toUpperCase();
  }
  return clean[0].toUpperCase();
};

const DEFAULT_CERTIFICATES = [
  { title: 'Generative AI', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Artificial Intelligence' },
  { title: 'Generative AI Fundamentals', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'AI Concepts' },
  { title: 'LLM & Transformers', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Deep Learning' },
  { title: 'CSS & Modern Layouts', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Frontend Engineering' },
  { title: 'MERN with AI Integration', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Full-Stack Development' },
  { title: 'Embeddings, Vector Databases & RAG', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'AI Architecture' },
  { title: 'ReactJS Advanced Architecture', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Frontend Engineering' },
  { title: 'NodeJS & Scalable Microservices', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Backend Engineering' },
  { title: 'ExpressJS & RESTful API Design', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Backend Engineering' },
  { title: 'MongoDB Aggregation & Atlas', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Database Systems' },
  { title: 'JavaScript ES6+ & Asynchronous Systems', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Web Engineering' },
  { title: 'HTML5 & Semantic Web Standards', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Web Development' },
  { title: 'Git, GitHub & CI/CD Workflows', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'DevOps & Tooling' },
  { title: 'Prompt Engineering & Autonomous Agents', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Applied AI' },
  { title: 'Full-Stack Security & Authentication', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Cybersecurity' },
  { title: 'Data Structures & Algorithmic Problem Solving', issuer: 'Fynity Innovations', issueDate: 'Nov 2026', category: 'Computer Science' },
];

const PortfolioHome = ({ socket, isOnline, viewerCount, onSendWave }) => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  // Guestbook form state
  const [guestName, setGuestName] = useState('');
  const [guestText, setGuestText] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);
  const [formFeedback, setFormFeedback] = useState({ error: '', success: '' });

  // Initial Data Fetch
  useEffect(() => {
    fetchProfile().then((data) => setProfile(data)).catch(console.error);
    fetchProjects().then((data) => setProjects(data)).catch(console.error);
    fetchCertificates().then((data) => setCertificates(data)).catch(console.error);
    fetchMessages().then((data) => setMessages(data)).catch(console.error);
  }, []);

  // Listen to live guestbook updates via Socket.IO
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMsg) => {
      setMessages((prev) => [newMsg, ...prev.filter((m) => m._id !== newMsg._id)]);
    };

    const handleDeleteMessage = (deletedId) => {
      setMessages((prev) => prev.filter((m) => m._id !== deletedId));
    };

    socket.on('new_message', handleNewMessage);
    socket.on('delete_message', handleDeleteMessage);

    return () => {
      socket.off('new_message', handleNewMessage);
      socket.off('delete_message', handleDeleteMessage);
    };
  }, [socket]);

  const handleGuestbookSubmit = async (e) => {
    e.preventDefault();
    setFormFeedback({ error: '', success: '' });

    if (!guestName.trim() || !guestText.trim()) {
      setFormFeedback({ error: 'Please provide both your name and a note.', success: '' });
      return;
    }

    try {
      setSubmittingNote(true);
      const created = await postMessage({ name: guestName, text: guestText });
      // If socket isn't connected, fallback to manual state update
      if (!isOnline) {
        setMessages((prev) => [created, ...prev]);
      }
      setGuestName('');
      setGuestText('');
      setFormFeedback({ error: '', success: 'Thank you! Your note has been posted.' });
    } catch (err) {
      setFormFeedback({ error: err.message || 'Could not post note.', success: '' });
    } finally {
      setSubmittingNote(false);
    }
  };

  const typewriterWords = [
    'Full-Stack Developer',
    'MERN stack builder',
    'Aarohan AI Fellow 2026',
    'Open to full-time roles',
  ];

  return (
    <main>
      {/* Live Status & Wave Bar */}
      <section className="live-bar" aria-label="Real-time site presence">
        <div className="container live-bar-inner">
          <div className="live-indicator">
            <span className={`status-dot ${isOnline ? 'online' : 'offline'}`} />
            <span className={`live-pill ${isOnline ? 'online' : 'offline'}`}>
              {isOnline ? 'Live' : 'Offline'}
            </span>
            <span>
              {viewerCount} {viewerCount === 1 ? 'person' : 'people'} viewing now
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={onSendWave}
              className="wave-btn"
              title="Broadcast a friendly wave to everyone viewing"
            >
              👋 Wave to visitors
            </button>
          </div>
        </div>
      </section>

      {/* 1. Hero Section */}
      <section className="hero-section container" id="about">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🚀</span>
              <span>Aarohan AI Fellowship 2026</span>
            </div>

            <h1 className="hero-title">
              {profile ? profile.name : 'Samardi Nageswararao'}
              <span className="handle">{profile ? profile.handle : '@nagesh'}</span>
            </h1>

            <Typewriter strings={typewriterWords} speed={70} deleteSpeed={35} pause={2000} />

            <p className="hero-description">
              {profile ? profile.about : 'Technology enthusiast, learner, creative project builder'}
            </p>

            <ul className="hero-meta-list">
              <li className="hero-meta-item">
                <span>📍</span>
                <span>{profile ? profile.location : 'Chinthapalli, Andhra Pradesh, India'}</span>
              </li>
              <li className="hero-meta-item">
                <span>💼</span>
                <span>{profile ? profile.status : 'Open to full-time roles'}</span>
              </li>
              <li className="hero-meta-item">
                <span>🌐</span>
                <span>
                  {profile && profile.languages ? profile.languages.join(', ') : 'Telugu, English, Hindi'}
                </span>
              </li>
            </ul>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
              </a>
              <a
                href={profile ? profile.github : 'https://github.com/nagesh855/NAGESH855.git'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub Profile ↗
              </a>
              <a href="#guestbook" className="btn btn-secondary">
                Sign Guestbook
              </a>
            </div>
          </div>

          {/* Right Hero: Orbiting MERN presentation with photo / initials */}
          <OrbitHero />
        </div>
      </section>

      {/* 2. Stats Section (Animated Counters) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-surface-raised)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Verified Metrics</span>
            <h2 className="section-title">CareerEzi Performance Stats</h2>
            <p className="section-subtitle">
              Problem solving trajectory and continuous engineering accomplishments verified on CareerEzi.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <AnimatedCounter target={profile?.stats?.problemsSolved ?? 12} />
              <div className="stat-label">Problems Solved</div>
              <span className="stat-badge">Platform Verified</span>
            </div>

            <div className="stat-card">
              <AnimatedCounter target={profile?.stats?.certificates ?? 16} />
              <div className="stat-label">Certificates</div>
              <span className="stat-badge">Fynity Innovations</span>
            </div>

            <div className="stat-card">
              <AnimatedCounter target={profile?.stats?.careerPoints ?? 12512} />
              <div className="stat-label">Career Points</div>
              <span className="stat-badge">Score Rating</span>
            </div>

            <div className="stat-card">
              <AnimatedCounter target={profile?.stats?.longestStreakDays ?? 5} suffix=" Days" />
              <div className="stat-label">Longest Streak</div>
              <span className="stat-badge">Rank: {profile?.stats?.rank || 'Master'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Projects Section */}
      <section className="section-padding container" id="projects">
        <div className="section-header">
          <span className="section-tag">Engineering Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world full-stack systems built with MongoDB, Express, React, Node.js and AI architectures.
          </p>
        </div>

        <div className="projects-grid">
          {(projects && projects.length > 0 ? projects : DEFAULT_PROJECTS).map((proj, idx) => {
            const theme = getProjectTheme(proj, idx);
            const subtitle =
              proj.subtitle ||
              (proj.type && proj.type !== 'solo'
                ? proj.type
                : proj.timeline
                ? `Solo project · ${proj.timeline}`
                : 'Full-stack');

            return (
              <div
                key={proj._id || proj.title}
                className="project-card"
                onClick={() => setSelectedProject(proj)}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${proj.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedProject(proj);
                }}
              >
                <div className="project-banner" style={{ background: theme.gradient }}>
                  <span className="project-initial">{theme.letter}</span>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{proj.title}</h3>
                  <div className="project-subtitle">{subtitle}</div>

                  <div className="project-tags">
                    {proj.technologies?.map((tech, tIdx) => (
                      <span key={tIdx} className="tag-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Skills & Education Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-surface-raised)' }} id="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Stack & Background</span>
            <h2 className="section-title">Skills & Education</h2>
            <p className="section-subtitle">
              Verified software proficiencies, academic background, and hackathon accomplishments.
            </p>
          </div>

          <div className="skills-edu-grid">
            {/* Skills Column */}
            <div className="skills-card">
              <div className="skills-group">
                <h3 className="skills-group-title">Verified on CareerEzi</h3>
                <div className="skills-list">
                  {profile?.skillsVerified?.map((skill, idx) => (
                    <div key={idx} className="skill-chip verified">
                      <span className="check-badge" aria-label="Verified">
                        ✓
                      </span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h3 className="skills-group-title">Additional Technical Skills</h3>
                <div className="skills-list">
                  {profile?.otherSkills?.map((skill, idx) => (
                    <div key={idx} className="skill-chip">
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <span className="section-tag" style={{ fontSize: '0.75rem', marginBottom: '8px' }}>
                  Hackathon Recognition
                </span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                  {profile?.achievement?.title || 'Aarohan Hackathon'}
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Completed {profile?.achievement?.date || 'Sep 2026'}
                </p>
              </div>
            </div>

            {/* Education & Academic Column */}
            <div className="edu-card">
              <h3 className="skills-group-title" style={{ marginBottom: '24px' }}>
                Education & Degree
              </h3>

              <div className="edu-timeline-item">
                <div className="edu-degree">
                  {profile?.education?.degree || 'BA (Telugu)'} ({profile?.education?.percentage || '75%'})
                </div>
                <div className="edu-institute">
                  {profile?.education?.institution || 'Government Degree College, Paderu'}
                </div>
                <div className="edu-meta">
                  Affiliated with {profile?.education?.university || 'Andhra University'}
                </div>
                <div className="edu-meta" style={{ marginTop: '4px' }}>
                  {profile?.education?.duration || 'May 2019 to May 2022'}
                </div>
              </div>

              <div className="edu-timeline-item">
                <div className="edu-degree">Aarohan AI Fellowship 2026</div>
                <div className="edu-institute">Cohort Batch 2026</div>
                <div className="edu-meta">
                  Intensive specialization in full-stack engineering, AI integrations, MERN apps, and real-world system architecture.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Credentials Strip (Slow Auto-Scrolling Marquee) */}
      <section className="section-padding container" id="credentials">
        <div className="section-header">
          <span className="section-tag">Accreditations</span>
          <h2 className="section-title">Verified Credentials</h2>
          <p className="section-subtitle">
            All 16 certificates verified by CareerEzi and issued by Fynity Innovations (Nov 2026).
          </p>
        </div>

        <div className="credentials-marquee-wrapper">
          <div className="credentials-marquee-track">
            {/* Render duplicated list for seamless looping */}
            {(() => {
              const list =
                certificates && certificates.length > 0 ? certificates : DEFAULT_CERTIFICATES;
              return [...list, ...list].map((cert, index) => {
                const palette = CERT_PALETTES[index % CERT_PALETTES.length];
                const initial = getCertInitial(cert.title);

                return (
                  <div
                    key={`${cert._id || cert.title}-${index}`}
                    className="cert-card"
                    style={{ '--cert-accent': palette.accent }}
                  >
                    <div className="cert-banner" style={{ background: palette.gradient }}>
                      <span className="cert-initial-badge">{initial}</span>
                      <span className="cert-verified-pill">✓ Verified</span>
                    </div>

                    <div className="cert-body">
                      <div>
                        <div className="cert-category" style={{ color: palette.accent }}>
                          {cert.category || 'Technology'}
                        </div>
                        <h4 className="cert-title">{cert.title}</h4>
                      </div>

                      <div className="cert-footer-row">
                        <span className="cert-issuer">{cert.issuer || 'Fynity Innovations'}</span>
                        <span className="cert-date">{cert.issueDate || 'Nov 2026'}</span>
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      </section>

      {/* 6. Guestbook Section */}
      <section className="section-padding container" id="guestbook">
        <div className="section-header">
          <span className="section-tag">Interactive Community</span>
          <h2 className="section-title">Live Guestbook</h2>
          <p className="section-subtitle">
            Leave a note or message! Synchronized in real time via WebSockets for all active visitors.
          </p>
        </div>

        <div className="guestbook-grid">
          {/* Note Submission Form */}
          <div className="guestbook-form-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Leave a Public Note</h3>

            {formFeedback.error && (
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  color: 'var(--danger)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  marginBottom: '16px',
                }}
              >
                {formFeedback.error}
              </div>
            )}

            {formFeedback.success && (
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--success)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  marginBottom: '16px',
                }}
              >
                {formFeedback.success}
              </div>
            )}

            <form onSubmit={handleGuestbookSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="guestName">
                  <span>Your Name / Handle</span>
                  <span className="form-char-count">{guestName.length}/40</span>
                </label>
                <input
                  id="guestName"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Priya Sharma or @priya"
                  maxLength={40}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="guestText">
                  <span>Message Note</span>
                  <span className="form-char-count">{guestText.length}/240</span>
                </label>
                <textarea
                  id="guestText"
                  className="form-textarea"
                  placeholder="Drop a greeting, project feedback, or inquiry..."
                  maxLength={240}
                  value={guestText}
                  onChange={(e) => setGuestText(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={submittingNote}
              >
                {submittingNote ? 'Broadcasting...' : 'Post Note to Guestbook'}
              </button>
            </form>
          </div>

          {/* Real-time Message Feed */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}
            >
              <h3 style={{ fontSize: '1.25rem' }}>Recent Messages ({messages.length})</h3>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                Latest 30 messages
              </span>
            </div>

            <div className="guestbook-feed">
              {messages.length === 0 ? (
                <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-subtle)' }}>
                  No messages yet. Be the first to leave a greeting!
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg._id || Math.random()} className="guestbook-entry">
                    <div className="guestbook-entry-header">
                      <span className="guestbook-author">{msg.name}</span>
                      <span className="guestbook-time">
                        {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'Just now'}
                      </span>
                    </div>
                    <p className="guestbook-text">{msg.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modal Popup for Selected Project */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </main>
  );
};

export default PortfolioHome;
