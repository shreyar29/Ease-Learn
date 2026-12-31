import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import './AuthForm.css';

const ForgotPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const isResetMode = Boolean(token);

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!email.trim()) {
      setError('Please enter your account email address.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest('/auth/forgot-password', {
        method: 'POST',
        skipUnauthorizedEvent: true,
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      setMessage(
        res.message ||
          'If an account exists for that email, a password reset link has been generated.'
      );
    } catch (err) {
      setError(err.message || 'Unable to process reset request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest('/auth/reset-password', {
        method: 'POST',
        skipUnauthorizedEvent: true,
        body: JSON.stringify({ token, newPassword }),
      });
      setMessage(res.message || 'Password updated successfully.');
      await refreshUser();
      window.setTimeout(() => navigate('/dashboard', { replace: true }), 900);
    } catch (err) {
      setError(err.message || 'Reset link is invalid or expired.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="el-auth-page">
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
          <span className="el-auth-side__badge">Account Recovery</span>
          <h2>Get back to your learning tracks safely.</h2>
          <p>
            Password reset tokens are cryptographically hashed, expire in 30 minutes, and
            automatically revoke all older sessions once used.
          </p>
        </div>
      </aside>

      <main className="el-auth-main">
        <div className="el-auth-topbar">
          <Link to="/login" className="el-auth-back">
            ← Back to sign in
          </Link>
        </div>

        <div className="el-auth-card">
          <div className="el-auth-head">
            <h1>{isResetMode ? 'Set a new password' : 'Forgot your password?'}</h1>
            <p>
              {isResetMode
                ? 'Choose a strong password with at least 8 characters.'
                : 'Enter your email address and we’ll generate a secure reset link.'}
            </p>
          </div>

          {error && (
            <div className="el-auth-alert" role="alert">
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div
              role="status"
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: '#eaf9f2',
                border: '1px solid #a8e4c8',
                color: '#0b7a52',
                fontSize: '0.88rem',
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              {message}
            </div>
          )}

          {!isResetMode ? (
            <form className="el-auth-form" onSubmit={handleRequestReset}>
              <div className="el-field">
                <label htmlFor="fp-email">Email address</label>
                <input
                  id="fp-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="el-auth-submit" disabled={submitting}>
                {submitting ? 'Generating link...' : 'Send Reset Link'}
              </button>
            </form>
          ) : (
            <form className="el-auth-form" onSubmit={handleResetPassword}>
              <div className="el-field">
                <label htmlFor="rp-new">New password</label>
                <input
                  id="rp-new"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <div className="el-field">
                <label htmlFor="rp-confirm">Confirm new password</label>
                <input
                  id="rp-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="el-auth-submit" disabled={submitting}>
                {submitting ? 'Updating password...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;
