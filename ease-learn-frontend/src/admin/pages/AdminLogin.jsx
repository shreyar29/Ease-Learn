import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';
import '../../pages/AuthForm.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, logout, isAuthenticated, isAdmin, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && isAuthenticated && isAdmin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [loading, isAuthenticated, isAdmin, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const cleanedEmail = email.trim().toLowerCase();
    if (!cleanedEmail || !password) {
      setError('Please enter your admin email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login({ email: cleanedEmail, password });
      if (user.role !== 'admin') {
        logout();
        setError('This account does not have administrator access.');
        return;
      }
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials or server error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="el-auth-page">
      {/* Left Admin Brand Panel */}
      <aside className="el-auth-side el-auth-side--admin">
        <div className="el-auth-side__grid" aria-hidden="true" />
        <div className="el-auth-side__glow" aria-hidden="true" />

        <div className="el-auth-side__top">
          <Link to="/" className="el-auth-brand">
            <span className="el-auth-brand__mark" aria-hidden="true">
              <img src={logo} alt="" />
            </span>
            <span className="el-auth-brand__wordmark">
              Ease<span>-Learn</span>
            </span>
          </Link>
        </div>

        <div className="el-auth-side__body">
          <span className="el-auth-side__badge">Admin Portal</span>
          <h2>Manage courses, learners, and certificates.</h2>
          <p>
            Protected administrator console powered by role-verified JWT authentication and
            encrypted password checks.
          </p>

          <div className="el-auth-side__shield">
            <span className="el-auth-side__shield-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div>
              <strong>Role-protected access</strong>
              <span>Only accounts with role &ldquo;admin&rdquo; may enter this portal.</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Admin Login Form */}
      <main className="el-auth-main">
        <div className="el-auth-topbar">
          <Link to="/" className="el-auth-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to home
          </Link>
          <Link to="/login" className="el-auth-admin-link">
            Learner Login
          </Link>
        </div>

        <div className="el-auth-card">
          <Link to="/" className="el-auth-mobile-brand">
            <span className="el-auth-brand__mark" aria-hidden="true">
              <img src={logo} alt="" />
            </span>
            <span className="el-auth-brand__wordmark el-auth-brand__wordmark--dark">
              Ease<span>-Learn</span>
            </span>
          </Link>

          <div className="el-auth-head">
            <h1>Administrator Sign In</h1>
            <p>Use your administrator account to manage Ease-Learn.</p>
          </div>

          {error && (
            <div className="el-auth-alert" role="alert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form className="el-auth-form" onSubmit={handleLogin} noValidate>
            <div className="el-field">
              <label htmlFor="admin-email">Admin email</label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@easelearn.local"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                required
              />
            </div>

            <div className="el-field">
              <label htmlFor="admin-password">Password</label>
              <div className="el-input-wrap">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  required
                />
                <button
                  type="button"
                  className="el-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="el-auth-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="el-spinner" aria-hidden="true" />
                  Verifying...
                </>
              ) : (
                'Sign In to Admin Portal'
              )}
            </button>
          </form>

          <div className="el-auth-hint-box">
            <strong>Setup note:</strong> Start MongoDB and run <code>npm run seed</code> inside{' '}
            <code>backend/</code> to create the initial admin account from your <code>.env</code>{' '}
            settings.
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
