import React, { useState, useEffect } from 'react';
import {
  loginAdmin,
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  fetchMessages,
  deleteMessage,
} from '../services/api';

const AdminDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem('portfolio_admin_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard Data
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [feedback, setFeedback] = useState({ text: '', type: '' });

  // Project Form State
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    type: 'solo',
    timeline: '',
    technologies: '',
    description: '',
    features: '',
    sourceUrl: '',
    liveUrl: '',
    featured: false,
  });

  const loadData = () => {
    fetchProjects().then(setProjects).catch(console.error);
    fetchMessages().then(setMessages).catch(console.error);
  };

  useEffect(() => {
    if (token) {
      loadData();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await loginAdmin(email, password);
      localStorage.setItem('portfolio_admin_token', res.token);
      setToken(res.token);
    } catch (err) {
      setLoginError(err.message || 'Login failed. Check your admin credentials.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio_admin_token');
    setToken('');
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    setFeedback({ text: '', type: '' });
    try {
      if (editingProjectId) {
        await updateProject(editingProjectId, projectForm, token);
        setFeedback({ text: 'Project updated successfully!', type: 'success' });
      } else {
        await createProject(projectForm, token);
        setFeedback({ text: 'New project created successfully!', type: 'success' });
      }
      // Reset form
      setEditingProjectId(null);
      setProjectForm({
        title: '',
        type: 'solo',
        timeline: '',
        technologies: '',
        description: '',
        features: '',
        sourceUrl: '',
        liveUrl: '',
        featured: false,
      });
      loadData();
    } catch (err) {
      setFeedback({ text: err.message || 'Operation failed', type: 'error' });
    }
  };

  const handleEditClick = (p) => {
    setEditingProjectId(p._id);
    setProjectForm({
      title: p.title,
      type: p.type || 'solo',
      timeline: p.timeline || '',
      technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : p.technologies,
      description: p.description || '',
      features: Array.isArray(p.features) ? p.features.join(', ') : p.features,
      sourceUrl: p.sourceUrl || '',
      liveUrl: p.liveUrl || '',
      featured: Boolean(p.featured),
    });
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id, token);
      setFeedback({ text: 'Project deleted.', type: 'success' });
      loadData();
    } catch (err) {
      setFeedback({ text: err.message, type: 'error' });
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this guestbook note permanently?')) return;
    try {
      await deleteMessage(id, token);
      setFeedback({ text: 'Guestbook entry deleted.', type: 'success' });
      loadData();
    } catch (err) {
      setFeedback({ text: err.message, type: 'error' });
    }
  };

  if (!token) {
    return (
      <div className="container section-padding" style={{ maxWidth: '440px' }}>
        <div className="admin-card">
          <div className="section-header" style={{ marginBottom: '24px' }}>
            <span className="section-tag">Security & Management</span>
            <h1 style={{ fontSize: '1.75rem' }}>Admin Access</h1>
            <p className="section-subtitle">
              Sign in with credentials configured in your environment.
            </p>
          </div>

          {loginError && (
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
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label" htmlFor="adminEmail">
                Admin Email
              </label>
              <input
                id="adminEmail"
                type="email"
                className="form-input"
                placeholder="nagesh@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="adminPassword">
                Password
              </label>
              <input
                id="adminPassword"
                type="password"
                className="form-input"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Log In to Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-padding">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <span className="section-tag">Control Center</span>
          <h1 style={{ fontSize: '2rem' }}>Portfolio Admin Dashboard</h1>
        </div>

        <button onClick={handleLogout} className="btn btn-secondary">
          Log Out
        </button>
      </div>

      {feedback.text && (
        <div
          style={{
            padding: '12px 18px',
            backgroundColor:
              feedback.type === 'error'
                ? 'rgba(239, 68, 68, 0.1)'
                : 'rgba(16, 185, 129, 0.1)',
            color: feedback.type === 'error' ? 'var(--danger)' : 'var(--success)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '24px',
            fontWeight: 600,
          }}
        >
          {feedback.text}
        </div>
      )}

      {/* Project Form (Create / Edit) */}
      <div className="admin-card">
        <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>
          {editingProjectId ? '✏️ Edit Project' : '➕ Add New Project'}
        </h2>

        <form onSubmit={handleSaveProject}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Project Title *</label>
              <input
                type="text"
                className="form-input"
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Timeline / Cohort *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Sep to Oct 2026"
                value={projectForm.timeline}
                onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Type</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. solo, collaborative"
                value={projectForm.type}
                onChange={(e) => setProjectForm({ ...projectForm, type: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Technologies (comma-separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="ReactJS, NodeJS, ExpressJS, MongoDB"
                value={projectForm.technologies}
                onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-textarea"
              rows={3}
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Key Features (comma-separated)</label>
            <textarea
              className="form-textarea"
              rows={2}
              placeholder="Real-time CRUD, JWT auth, Socket counter"
              value={projectForm.features}
              onChange={(e) => setProjectForm({ ...projectForm, features: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Source Code URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://github.com/..."
                value={projectForm.sourceUrl}
                onChange={(e) => setProjectForm({ ...projectForm, sourceUrl: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Live Demo URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://..."
                value={projectForm.liveUrl}
                onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', marginTop: '10px' }}>
            <button type="submit" className="btn btn-primary">
              {editingProjectId ? 'Update Project' : 'Publish Project'}
            </button>
            {editingProjectId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditingProjectId(null);
                  setProjectForm({
                    title: '',
                    type: 'solo',
                    timeline: '',
                    technologies: '',
                    description: '',
                    features: '',
                    sourceUrl: '',
                    liveUrl: '',
                    featured: false,
                  });
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Projects List Management */}
      <div className="admin-card">
        <h2 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Manage Projects ({projects.length})</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Timeline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id}>
                  <td style={{ fontWeight: 600 }}>{p.title}</td>
                  <td>{p.type}</td>
                  <td>{p.timeline}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleEditClick(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm"
                        style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}
                        onClick={() => handleDeleteProject(p._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Guestbook Messages Moderation */}
      <div className="admin-card">
        <h2 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>
          Guestbook Moderation ({messages.length})
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Author</th>
                <th>Text</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m._id}>
                  <td style={{ fontWeight: 600 }}>{m.name}</td>
                  <td style={{ maxWidth: '350px' }}>{m.text}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                    {new Date(m.createdAt).toLocaleString()}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm"
                      style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}
                      onClick={() => handleDeleteMessage(m._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
