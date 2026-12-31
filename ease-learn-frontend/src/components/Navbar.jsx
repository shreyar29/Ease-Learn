import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import CourseIcon from './CourseIcon';
import logo from '../assets/logo.png';
import './Navbar.css';

const LANDING_SECTIONS = ['tracks', 'features', 'how-it-works'];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const onLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  const [menuOpen, setMenuOpen] = useState(false);
  const [tracksOpen, setTracksOpen] = useState(false);
  const [mobileTracksOpen, setMobileTracksOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    let active = true;
    apiRequest('/courses')
      .then((res) => {
        if (active) setCourses(Array.isArray(res.courses) ? res.courses : []);
      })
      .catch(() => {
        if (active) setCourses([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const megaTracks = useMemo(() => courses.slice(0, 4), [courses]);

  const tracksRef = useRef(null);
  const accountRef = useRef(null);
  const searchInputRef = useRef(null);
  const hoverTimerRef = useRef(null);

  const isLanding = location.pathname === '/';
  const isAdmin = user?.role === 'admin';
  const userInitial = user?.name ? user.name.trim().charAt(0).toUpperCase() : 'U';

  // Scroll shadow + reading progress bar + landing section spy
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      if (isLanding) {
        let current = '';
        for (const id of LANDING_SECTIONS) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom >= 140) {
              current = id;
              break;
            }
          }
        }
        setActiveSection(current);
      } else {
        setActiveSection('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLanding]);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setTracksOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // Keyboard shortcuts (Ctrl/Cmd+K for search, Escape to close)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTracksOpen(false);
        setAccountOpen(false);
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setMenuOpen(false);
        setTracksOpen(false);
        setAccountOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-focus search input when modal opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
    if (!searchOpen) setSearchQuery('');
    return undefined;
  }, [searchOpen]);

  // Close desktop dropdowns when clicking outside
  useEffect(() => {
    const onPointerDown = (e) => {
      if (tracksRef.current && !tracksRef.current.contains(e.target)) {
        setTracksOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses.slice(0, 6);
    return courses
      .filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.category || '').toLowerCase().includes(q) ||
          (t.level || '').toLowerCase().includes(q) ||
          (t.skills || []).some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [courses, searchQuery]);

  const handleTracksEnter = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setTracksOpen(true);
  };

  const handleTracksLeave = () => {
    hoverTimerRef.current = window.setTimeout(() => setTracksOpen(false), 140);
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    if (filteredTracks.length > 0) {
      navigate(`/courses/${filteredTracks[0].slug || filteredTracks[0]._id}`);
    } else {
      navigate('/all-courses');
    }
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setTracksOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  };

  return (
    <>
      <header className={`el-header ${scrolled ? 'el-header--scrolled' : ''}`}>
        <div className="el-header__inner">
          {/* Brand */}
          <Link to="/" className="el-brand" onClick={closeAll} aria-label="Ease-Learn home">
            <span className="el-brand__mark" aria-hidden="true">
              <img src={logo} alt="" />
            </span>
            <span className="el-brand__copy">
              <span className="el-brand__wordmark">
                Ease<span className="el-brand__accent">-Learn</span>
              </span>
              <span className="el-brand__tag">Education · Tech</span>
            </span>
          </Link>

          {/* Desktop Primary Nav Pill */}
          <nav className="el-nav-desktop" aria-label="Primary">
            <div className="el-nav-rail">
              {/* Tracks Mega Dropdown */}
              <div
                className="el-dropdown"
                ref={tracksRef}
                onMouseEnter={handleTracksEnter}
                onMouseLeave={handleTracksLeave}
              >
                <button
                  type="button"
                  className={`el-nav__link el-nav__trigger ${
                    tracksOpen || activeSection === 'tracks' ? 'el-nav__link--active' : ''
                  }`}
                  aria-expanded={tracksOpen}
                  aria-haspopup="menu"
                  onClick={() => setTracksOpen((prev) => !prev)}
                >
                  Tracks
                  <svg
                    className={`el-chevron ${tracksOpen ? 'el-chevron--open' : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  className={`el-mega-menu ${tracksOpen ? 'el-mega-menu--open' : ''}`}
                  role="menu"
                  aria-label="Learning tracks"
                >
                  <div className="el-mega-menu__head">
                    <span>Featured CS Tracks</span>
                    <span className="el-mega-menu__badge">
                      {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                    </span>
                  </div>

                  {megaTracks.length > 0 ? (
                    <div className="el-mega-menu__grid">
                      {megaTracks.map((track) => (
                        <Link
                          key={track._id || track.slug}
                          to={`/courses/${track.slug || track._id}`}
                          className="el-mega-item"
                          role="menuitem"
                          onClick={closeAll}
                        >
                          <span className={`el-mega-item__icon el-mega-item__icon--${track.accent || 'cobalt'}`}>
                            <CourseIcon name={track.iconKey} />
                          </span>
                          <span className="el-mega-item__body">
                            <strong>{track.title}</strong>
                            <span>
                              {track.level} · {track.duration}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div style={{ padding: '16px 8px', fontSize: '0.85rem', color: '#52657e' }}>
                      Connect backend &amp; MongoDB to load live courses.
                    </div>
                  )}

                  <div className="el-mega-menu__footer">
                    <span>Not sure where to start?</span>
                    <Link to="/all-courses" className="el-mega-menu__cta" onClick={closeAll}>
                      Browse all courses
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {isLanding ? (
                <>
                  <a
                    href="#features"
                    className={`el-nav__link ${activeSection === 'features' ? 'el-nav__link--active' : ''}`}
                  >
                    Features
                  </a>
                  <a
                    href="#how-it-works"
                    className={`el-nav__link ${activeSection === 'how-it-works' ? 'el-nav__link--active' : ''}`}
                  >
                    How It Works
                  </a>
                </>
              ) : (
                <>
                  <Link
                    to="/"
                    className={`el-nav__link ${isActive('/') ? 'el-nav__link--active' : ''}`}
                  >
                    Home
                  </Link>
                  <Link
                    to="/all-courses"
                    className={`el-nav__link ${
                      isActive('/all-courses') || isActive('/courses') ? 'el-nav__link--active' : ''
                    }`}
                  >
                    Catalog
                  </Link>
                  {isAuthenticated && (
                    <Link
                      to="/dashboard"
                      className={`el-nav__link ${isActive('/dashboard') ? 'el-nav__link--active' : ''}`}
                    >
                      Dashboard
                    </Link>
                  )}
                </>
              )}
            </div>
          </nav>

          {/* Right Utilities & CTAs */}
          <div className="el-header__right">
            <button
              type="button"
              className="el-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search courses (Ctrl+K)"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span className="el-search-trigger__label">Search tracks</span>
              <kbd className="el-search-trigger__kbd">Ctrl K</kbd>
            </button>

            <div className="el-header__actions">
              {isAuthenticated ? (
                <div className="el-dropdown" ref={accountRef}>
                  <button
                    type="button"
                    className="el-user-chip"
                    aria-expanded={accountOpen}
                    aria-haspopup="menu"
                    onClick={() => setAccountOpen((prev) => !prev)}
                  >
                    <span className="el-user-chip__avatar" aria-hidden="true">
                      {userInitial}
                    </span>
                    <span className="el-user-chip__name">{user?.name || 'Account'}</span>
                    <svg
                      className={`el-chevron ${accountOpen ? 'el-chevron--open' : ''}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  <div
                    className={`el-account-menu ${accountOpen ? 'el-account-menu--open' : ''}`}
                    role="menu"
                  >
                    <div className="el-account-menu__header">
                      <strong>{user?.name || 'Learner'}</strong>
                      <span>{user?.email || 'Signed in'}</span>
                    </div>
                    <Link to="/dashboard" className="el-account-item" role="menuitem" onClick={closeAll}>
                      Dashboard
                    </Link>
                    <Link to="/certificates" className="el-account-item" role="menuitem" onClick={closeAll}>
                      My Certificates
                    </Link>
                    <Link to="/profile" className="el-account-item" role="menuitem" onClick={closeAll}>
                      Profile &amp; Settings
                    </Link>
                    {isAdmin && (
                      <Link to="/admin/dashboard" className="el-account-item el-account-item--admin" role="menuitem" onClick={closeAll}>
                        Admin Portal
                      </Link>
                    )}
                    {onLogout && (
                      <>
                        <div className="el-account-menu__sep" />
                        <button
                          type="button"
                          className="el-account-item el-account-item--danger"
                          role="menuitem"
                          onClick={() => {
                            closeAll();
                            onLogout();
                          }}
                        >
                          Log Out
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <Link to="/login" className="el-nav-btn el-nav-btn--ghost">
                    Log In
                  </Link>
                  <Link to="/login?mode=signup" className="el-nav-btn el-nav-btn--primary">
                    <span>Get Started</span>
                    <svg
                      className="el-nav-btn__arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className={`el-menu-toggle ${menuOpen ? 'el-menu-toggle--open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div className="el-scroll-bar" aria-hidden="true">
          <div className="el-scroll-bar__fill" style={{ width: `${scrollProgress}%` }} />
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`el-drawer-backdrop ${menuOpen ? 'el-drawer-backdrop--open' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside
        id="mobile-navigation"
        className={`el-drawer ${menuOpen ? 'el-drawer--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <form className="el-drawer__search" onSubmit={handleQuickSearchSubmit}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search learning tracks..."
            aria-label="Search learning tracks"
          />
        </form>

        <div className="el-drawer__group">
          <button
            type="button"
            className="el-drawer__accordion-trigger"
            aria-expanded={mobileTracksOpen}
            onClick={() => setMobileTracksOpen((prev) => !prev)}
          >
            <span>Learning Tracks</span>
            <svg
              className={`el-chevron ${mobileTracksOpen ? 'el-chevron--open' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {mobileTracksOpen && (
            <div className="el-drawer__sublist">
              {megaTracks.map((track) => (
                <Link
                  key={track._id || track.slug}
                  to={`/courses/${track.slug || track._id}`}
                  className="el-drawer__sublink"
                  onClick={closeAll}
                >
                  <span className={`el-mega-item__icon el-mega-item__icon--${track.accent || 'cobalt'}`}>
                    <CourseIcon name={track.iconKey} />
                  </span>
                  <span>
                    <strong>{track.title}</strong>
                    <small>
                      {track.level} · {track.duration}
                    </small>
                  </span>
                </Link>
              ))}
            </div>
          )}

          {isLanding ? (
            <>
              <a href="#features" className="el-drawer__link" onClick={closeAll}>
                Features
              </a>
              <a href="#how-it-works" className="el-drawer__link" onClick={closeAll}>
                How It Works
              </a>
            </>
          ) : (
            <Link to="/" className="el-drawer__link" onClick={closeAll}>
              Home
            </Link>
          )}
          <Link to="/all-courses" className="el-drawer__link" onClick={closeAll}>
            All Courses
          </Link>
          {isAuthenticated && (
            <>
              <Link to="/dashboard" className="el-drawer__link" onClick={closeAll}>
                Dashboard
              </Link>
              <Link to="/profile" className="el-drawer__link" onClick={closeAll}>
                Profile
              </Link>
              {isAdmin && (
                <Link to="/admin/dashboard" className="el-drawer__link" onClick={closeAll}>
                  Admin Portal
                </Link>
              )}
            </>
          )}
        </div>

        <div className="el-drawer__actions">
          {isAuthenticated ? (
            onLogout ? (
              <button
                type="button"
                className="el-nav-btn el-nav-btn--outline-block"
                onClick={() => {
                  closeAll();
                  onLogout();
                }}
              >
                Log Out
              </button>
            ) : (
              <Link to="/dashboard" className="el-nav-btn el-nav-btn--primary" onClick={closeAll}>
                Go to Dashboard
              </Link>
            )
          ) : (
            <>
              <Link to="/login" className="el-nav-btn el-nav-btn--outline-block" onClick={closeAll}>
                Log In
              </Link>
              <Link to="/login?mode=signup" className="el-nav-btn el-nav-btn--primary" onClick={closeAll}>
                Get Started Free
              </Link>
            </>
          )}
        </div>
      </aside>

      {/* Command-style Quick Search Modal */}
      {searchOpen && (
        <div
          className="el-search-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Search courses"
          onClick={() => setSearchOpen(false)}
        >
          <div className="el-search-dialog" onClick={(e) => e.stopPropagation()}>
            <form className="el-search-dialog__bar" onSubmit={handleQuickSearchSubmit}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracks by topic, skill, or level..."
              />
              <button
                type="button"
                className="el-search-dialog__esc"
                onClick={() => setSearchOpen(false)}
              >
                Esc
              </button>
            </form>

            <div className="el-search-dialog__results">
              {filteredTracks.length > 0 ? (
                filteredTracks.map((track) => (
                  <Link
                    key={track._id || track.slug}
                    to={`/courses/${track.slug || track._id}`}
                    className="el-search-result"
                    onClick={closeAll}
                  >
                    <span className={`el-mega-item__icon el-mega-item__icon--${track.accent}`}>
                      <CourseIcon name={track.iconKey} />
                    </span>
                    <span className="el-search-result__body">
                      <strong>{track.title}</strong>
                      <span>
                        {track.category} · {track.level} · {track.duration}
                      </span>
                    </span>
                    <svg className="el-search-result__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                ))
              ) : (
                <div className="el-search-empty">
                  <p>No tracks matched &ldquo;{searchQuery}&rdquo;.</p>
                  <Link to="/all-courses" onClick={closeAll}>
                    View all courses
                  </Link>
                </div>
              )}
            </div>

            <div className="el-search-dialog__footer">
              <span>Press <kbd>Enter</kbd> to open top result</span>
              <Link to="/all-courses" onClick={closeAll}>
                Open full catalog →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
