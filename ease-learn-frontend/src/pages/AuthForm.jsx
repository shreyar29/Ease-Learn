import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import owlMascot from '../assets/auth-mascot.png';
import './AuthForm.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', tone: '' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', tone: 'weak' };
  if (score === 2) return { score: 2, label: 'Fair', tone: 'fair' };
  if (score === 3) return { score: 3, label: 'Good', tone: 'good' };
  return { score: 4, label: 'Strong', tone: 'strong' };
};

const EyeIcon = ({ open }) =>
  open ? (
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
  );

const AuthForm = ({ defaultMode = 'login' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { login, register, isAuthenticated, isAdmin, loading } = useAuth();

  const initialMode =
    defaultMode === 'signup' || searchParams.get('mode') === 'signup' ? 'signup' : 'login';

  const [mode, setMode] = useState(initialMode);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectTarget = location.state?.from?.pathname || null;

  useEffect(() => {
    const queryMode = searchParams.get('mode');
    if (queryMode === 'signup') setMode('signup');
    else if (queryMode === 'login') setMode('login');
  }, [searchParams]);

  // Redirect if already signed in
  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(isAdmin ? '/admin/dashboard' : redirectTarget || '/dashboard', { replace: true });
    }
  }, [loading, isAuthenticated, isAdmin, navigate, redirectTarget]);

  const strength = useMemo(() => getPasswordStrength(formData.password), [formData.password]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setShowPassword(false);
    setShowConfirm(false);
    setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
    if (nextMode === 'signup') {
      setSearchParams({ mode: 'signup' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (mode === 'signup') {
      if (name.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!EMAIL_RE.test(email)) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    } else {
      if (!EMAIL_RE.test(email) || !password) {
        setError('Please enter your email address and password.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const signedInUser =
        mode === 'signup'
          ? await register({ name, email, password })
          : await login({ email, password });

      if (signedInUser.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate(redirectTarget || '/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="el-auth-page">
      {/* Left Brand Panel */}
      <aside className="el-auth-side">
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
          <span className="el-auth-side__badge">
            {mode === 'signup' ? 'Join Ease-Learn' : 'Welcome back'}
          </span>
          <h2>
            {mode === 'signup'
              ? 'Start building skills that stick.'
              : 'Pick up right where you left off.'}
          </h2>
          <p>
            Structured modules, instant checkpoint quizzes, and shareable certificates—saved
            securely to your personal dashboard.
          </p>

          <ul className="el-auth-perks">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Track progress across every module
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Auto-graded quizzes with instant feedback
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Certificates unlocked at 100% completion
            </li>
          </ul>
        </div>

        <div className="el-auth-side__mascot-stage" aria-hidden="true">
          <div className="el-auth-halo" />
          <div className="el-auth-orbit" />

          <div className="el-auth-float-pill">
            <span className="el-auth-float-pill__dot" />
            <span>
              {mode === 'signup' ? 'Ready to start learning!' : 'Unlock your dashboard'}
            </span>
          </div>

          <img src={owlMascot} alt="" className="el-auth-owl" />
          <div className="el-auth-owl-shadow" />
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="el-auth-main">
        <div className="el-auth-topbar">
          <Link to="/" className="el-auth-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to home
          </Link>
          <Link to="/admin/login" className="el-auth-admin-link">
            Admin Portal
          </Link>
        </div>

        <div className="el-auth-card">
          {/* Mobile Brand Header */}
          <Link to="/" className="el-auth-mobile-brand">
            <span className="el-auth-brand__mark" aria-hidden="true">
              <img src={logo} alt="" />
            </span>
            <span className="el-auth-brand__wordmark el-auth-brand__wordmark--dark">
              Ease<span>-Learn</span>
            </span>
          </Link>

          <div className="el-auth-head">
            <h1>{mode === 'signup' ? 'Create your account' : 'Sign in to Ease-Learn'}</h1>
            <p>
              {mode === 'signup'
                ? 'Set up your free learner account in under a minute.'
                : 'Enter your credentials to access your dashboard.'}
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div className="el-auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`el-auth-tab ${mode === 'login' ? 'el-auth-tab--active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Log In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`el-auth-tab ${mode === 'signup' ? 'el-auth-tab--active' : ''}`}
              onClick={() => switchMode('signup')}
            >
              Sign Up
            </button>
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

          <form className="el-auth-form" onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div className="el-field">
                <label htmlFor="auth-name">Full name</label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="el-field">
              <label htmlFor="auth-email">Email address</label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="el-field">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="auth-password" style={{ margin: 0 }}>Password</label>
                {mode === 'login' && (
                  <Link
                    to="/forgot-password"
                    style={{ fontSize: '0.78rem', fontWeight: 650, color: '#0066cc', textDecoration: 'none' }}
                  >
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="el-input-wrap">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  placeholder={mode === 'signup' ? 'At least 8 characters' : 'Enter your password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="el-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>

              {mode === 'signup' && formData.password && (
                <div className="el-strength" aria-live="polite">
                  <div className="el-strength__bars">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className={
                          strength.score >= level ? `el-strength__bar--${strength.tone}` : ''
                        }
                      />
                    ))}
                  </div>
                  <span className={`el-strength__label el-strength__label--${strength.tone}`}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            {mode === 'signup' && (
              <div className="el-field">
                <label htmlFor="auth-confirm">Confirm password</label>
                <div className="el-input-wrap">
                  <input
                    id="auth-confirm"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="el-eye-btn"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    <EyeIcon open={showConfirm} />
                  </button>
                </div>
              </div>
            )}

            <button type="submit" className="el-auth-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="el-spinner" aria-hidden="true" />
                  {mode === 'signup' ? 'Creating account...' : 'Signing in...'}
                </>
              ) : mode === 'signup' ? (
                'Create Free Account'
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="el-auth-switch">
            {mode === 'signup' ? 'Already have an account?' : 'New to Ease-Learn?'}{' '}
            <button
              type="button"
              className="el-auth-switch__btn"
              onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')}
            >
              {mode === 'signup' ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default AuthForm;
