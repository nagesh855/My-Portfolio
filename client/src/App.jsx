import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import io from 'socket.io-client';
import PortfolioHome from './pages/PortfolioHome';
import AdminDashboard from './pages/AdminDashboard';

const SOCKET_SERVER_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const location = useLocation();

  // Theme Management (System default + manual toggle)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Socket.IO State
  const [socket, setSocket] = useState(null);
  const [isOnline, setIsOnline] = useState(false);
  const [viewerCount, setViewerCount] = useState(1);
  const [toasts, setToasts] = useState([]);

  // Mobile navigation drawer toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('mobile-nav-active');
    } else {
      document.body.classList.remove('mobile-nav-active');
    }
    return () => {
      document.body.classList.remove('mobile-nav-active');
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const s = io(SOCKET_SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      timeout: 5000,
    });

    s.on('connect', () => {
      setIsOnline(true);
    });

    s.on('disconnect', () => {
      setIsOnline(false);
    });

    s.on('connect_error', () => {
      setIsOnline(false);
    });

    s.on('viewer_count', (count) => {
      setViewerCount(count);
    });

    s.on('receive_wave', (waveData) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, ...waveData }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, []);

  const handleSendWave = () => {
    if (socket && isOnline) {
      socket.emit('send_wave', { name: 'Visitor' });
    } else {
      // Local preview if socket offline
      const id = Date.now();
      setToasts((prev) => [
        ...prev,
        {
          id,
          sender: 'You',
          message: '👋 sent a friendly wave! (Socket offline - local preview)',
        },
      ]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    }
  };

  return (
    <div>
      {/* Navigation Header */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Samardi Nageswararao Portfolio Home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="brand-text">Samardi Nageswararao</span>
            <span className="brand-badge">MERN</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-links">
              <li>
                <a href="/#about" className="nav-link">
                  About
                </a>
              </li>
              <li>
                <a href="/#projects" className="nav-link">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#skills" className="nav-link">
                  Skills & Education
                </a>
              </li>
              <li>
                <a href="/#credentials" className="nav-link">
                  Credentials
                </a>
              </li>
              <li>
                <a href="/#guestbook" className="nav-link">
                  Guestbook
                </a>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title="Toggle Color Theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Mobile Navigation Toggle Button */}
            <button
              type="button"
              className={`mobile-nav-toggle ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileNavigationDrawer"
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer & Backdrop */}
        {mobileMenuOpen && (
          <div
            className="mobile-nav-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <div
          id="mobileNavigationDrawer"
          className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="mobile-nav-header">
            <span className="mobile-nav-title">Navigation</span>
            <button
              type="button"
              className="mobile-nav-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <ul className="mobile-nav-list">
            <li>
              <a
                href="/#about"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">👤</span>
                <span>About</span>
              </a>
            </li>
            <li>
              <a
                href="/#projects"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">🚀</span>
                <span>Projects</span>
              </a>
            </li>
            <li>
              <a
                href="/#skills"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">⚡</span>
                <span>Skills & Education</span>
              </a>
            </li>
            <li>
              <a
                href="/#credentials"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">📜</span>
                <span>Credentials</span>
              </a>
            </li>
            <li>
              <a
                href="/#guestbook"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">💬</span>
                <span>Guestbook</span>
              </a>
            </li>
            <li className="mobile-nav-divider" />
            <li>
              <Link
                to="/admin"
                className="mobile-nav-item"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">⚙️</span>
                <span>Admin Dashboard</span>
              </Link>
            </li>
          </ul>
        </div>
      </header>

      {/* Primary Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <PortfolioHome
              socket={socket}
              isOnline={isOnline}
              viewerCount={viewerCount}
              onSendWave={handleSendWave}
            />
          }
        />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      {/* Real-time Toast Notifications for Waves */}
      <aside className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast" role="status">
            <span>👋</span>
            <div>
              <strong>{toast.sender}:</strong> {toast.message}
            </div>
          </div>
        ))}
      </aside>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand">
            <span>Samardi Nageswararao</span>
            <span className="brand-badge">@nagesh</span>
          </div>

          <p style={{ maxWidth: '500px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Full-Stack Developer (MERN) · Aarohan AI Fellowship 2026 · Technology enthusiast, learner, creative project builder.
          </p>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/nagesh855/NAGESH855.git"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              GitHub Repository
            </a>
            <a href="mailto:nagesh@example.com" className="nav-link">
              Contact Email
            </a>
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} Samardi Nageswararao. Designed with Syne & DM Sans typography. Built with MERN Stack + WebSockets.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
