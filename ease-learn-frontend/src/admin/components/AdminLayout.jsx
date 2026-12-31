import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';
import '../Admin.css';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Overview', icon: 'grid' },
  { to: '/admin/courses', label: 'Courses', icon: 'book' },
  { to: '/admin/add-course', label: 'Add Course', icon: 'plus' },
  { to: '/admin/enrolled-users', label: 'Users', icon: 'users' },
  { to: '/admin/certificates', label: 'Certificates', icon: 'award' },
  { to: '/admin/newsletter', label: 'Newsletter', icon: 'mail' },
];

const NavIcon = ({ name }) => {
  switch (name) {
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'plus':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'award':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
  }
};

const AdminLayout = ({ title, subtitle, actions = null, children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="el-admin-shell">
      {drawerOpen && (
        <div className="el-admin-backdrop" onClick={() => setDrawerOpen(false)} />
      )}

      <aside className={`el-admin-sidebar ${drawerOpen ? 'el-admin-sidebar--open' : ''}`}>
        <div className="el-admin-brand-wrap">
          <Link to="/admin/dashboard" className="el-admin-brand" onClick={() => setDrawerOpen(false)}>
            <span className="el-admin-brand__mark">
              <img src={logo} alt="" />
            </span>
            <div>
              <strong>Ease-Learn</strong>
              <small>Admin Console</small>
            </div>
          </Link>
        </div>

        <nav className="el-admin-nav" aria-label="Admin navigation">
          {ADMIN_LINKS.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to === '/admin/courses' && location.pathname.startsWith('/admin/edit-course'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`el-admin-nav__link ${active ? 'el-admin-nav__link--active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="el-admin-sidebar__foot">
          <Link to="/" className="el-admin-site-link">
            ← View public site
          </Link>
          <button type="button" className="el-admin-logout" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </aside>

      <div className="el-admin-body">
        <header className="el-admin-topbar">
          <div className="el-admin-topbar__left">
            <button
              type="button"
              className="el-admin-menu-btn"
              aria-label="Toggle admin menu"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>

          <div className="el-admin-topbar__right">
            {actions}
            <span className="el-admin-user-pill">
              <span className="el-admin-user-dot">
                {(user?.name || 'A').charAt(0).toUpperCase()}
              </span>
              <span>{user?.name || 'Admin'}</span>
            </span>
          </div>
        </header>

        <main className="el-admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
