import React, { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          ✕
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="project-badge">{project.type || 'solo project'}</span>
          <span style={{ marginLeft: '12px', fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
            {project.timeline}
          </span>
        </div>

        <h2 style={{ fontSize: '1.75rem', marginBottom: '16px' }}>{project.title}</h2>

        <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.6' }}>
          {project.description}
        </p>

        {project.features && project.features.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '10px' }}>Key Capabilities & Architecture</h4>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              {project.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div style={{ marginBottom: '28px' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '10px' }}>Technologies</h4>
            <div className="project-tags">
              {project.technologies.map((t, idx) => (
                <span key={idx} className="tag-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              GitHub Source ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
