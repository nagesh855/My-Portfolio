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
          {projects.map((proj) => (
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
              <div>
                <div className="project-card-header">
                  <span className="project-badge">{proj.type || 'solo'}</span>
                  <span className="project-timeline">{proj.timeline}</span>
                </div>

                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
              </div>

              <div>
                <div className="project-tags">
                  {proj.technologies?.map((tech, idx) => (
                    <span key={idx} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <span className="project-view-cta">Click for full details →</span>
                  {proj.sourceUrl && (
                    <a
                      href={proj.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="nav-link"
                      style={{ fontSize: '0.85rem' }}
                    >
                      Source ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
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
            {[...certificates, ...certificates].map((cert, index) => (
              <div
                key={`${cert._id || cert.title}-${index}`}
                className={`cert-card ${cert.isPlaceholder ? 'placeholder' : ''}`}
              >
                <div className="cert-header">
                  <span className="cert-badge">Verified CareerEzi</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                    {cert.category || 'Tech'}
                  </span>
                </div>
                <div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
                <div className="cert-date">Issued: {cert.issueDate}</div>
              </div>
            ))}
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
