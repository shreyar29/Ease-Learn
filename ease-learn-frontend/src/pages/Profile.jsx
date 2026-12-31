import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Profile.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'account', label: 'Account Details' },
  { id: 'security', label: 'Security' },
  { id: 'credentials', label: 'Credentials' },
];

const getPasswordStrength = (pwd) => {
  if (!pwd) return { score: 0, label: '', tone: 'empty' };
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
  if (/\d/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', tone: 'weak' };
  if (score === 2) return { score: 2, label: 'Fair', tone: 'fair' };
  if (score === 3) return { score: 3, label: 'Good', tone: 'good' };
  return { score: 4, label: 'Strong', tone: 'strong' };
};

const formatDate = (value, opts = { year: 'numeric', month: 'short', day: 'numeric' }) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', opts);
};

const Profile = () => {
  const { setUser: setAuthUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Edit profile state
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [syncCertificateNames, setSyncCertificateNames] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const [pwdMsg, setPwdMsg] = useState('');
  const [pwdErr, setPwdErr] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/user/profile')
      .then((res) => {
        if (!active) return;
        setData(res);
        setName(res.user.name || '');
        setBio(res.user.bio || '');
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const strength = useMemo(() => getPasswordStrength(newPassword), [newPassword]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    if (name.trim().length < 2) {
      setProfileErr('Name must be at least 2 characters.');
      return;
    }
    setSavingProfile(true);
    try {
      const res = await apiRequest('/user/profile', {
        method: 'PUT',
        body: JSON.stringify({ name: name.trim(), bio: bio.trim(), syncCertificateNames }),
      });
      setAuthUser(res.user);
      setData((prev) =>
        prev
          ? {
              ...prev,
              user: res.user,
              ...(res.certificates ? { certificates: res.certificates } : {}),
            }
          : prev
      );
      setSyncCertificateNames(false);
      setProfileMsg(res.message || 'Account details saved successfully.');
    } catch (err) {
      setProfileErr(err.message || 'Unable to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMsg('');
    setPwdErr('');
    if (!currentPassword || !newPassword) {
      setPwdErr('Please enter your current and new password.');
      return;
    }
    if (newPassword.length < 8) {
      setPwdErr('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPwdErr('New passwords do not match.');
      return;
    }
    setSavingPwd(true);
    try {
      const res = await apiRequest('/user/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPwdMsg(res.message || 'Password updated successfully.');
    } catch (err) {
      setPwdErr(err.message || 'Unable to update password.');
    } finally {
      setSavingPwd(false);
    }
  };

  const user = data?.user;
  const initial = user?.name ? user.name.trim().charAt(0).toUpperCase() : 'U';
  const memberSince = user?.createdAt
    ? formatDate(user.createdAt, { year: 'numeric', month: 'long' })
    : null;
  const bioLen = bio.length;

  return (
    <div className="el-profile-page">
      <Navbar />

      {/* Executive Navy Header Banner */}
      <section className="el-profile-hero">
        <div className="el-profile-container el-profile-hero__inner">
          <div className="el-profile-hero__left">
            <div className="el-profile-avatar" aria-hidden="true">
              <span>{initial}</span>
            </div>
            <div className="el-profile-hero__meta">
              <div className="el-profile-badges">
                <span className="el-profile-role">
                  {user?.role === 'admin' ? 'Administrator' : 'Verified Learner'}
                </span>
                {memberSince && (
                  <span className="el-profile-since">Member since {memberSince}</span>
                )}
              </div>
              <h1>{user?.name || 'Your Profile'}</h1>
              <p className="el-profile-email">{user?.email || ''}</p>
              {user?.bio ? (
                <p className="el-profile-bio-preview">{user.bio}</p>
              ) : (
                !loading &&
                user && (
                  <p className="el-profile-bio-preview el-profile-bio-preview--muted">
                    Add a short bio in Account Details to personalize your learner profile.
                  </p>
                )
              )}
            </div>
          </div>

          <div className="el-profile-hero__actions">
            <Link to="/dashboard" className="el-prof-hero-btn el-prof-hero-btn--ghost">
              Dashboard
            </Link>
            <Link to="/certificates" className="el-prof-hero-btn el-prof-hero-btn--solid">
              My Certificates
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Tab Rail */}
      <div className="el-profile-tabrail">
        <div className="el-profile-container">
          <nav className="el-profile-tabs" aria-label="Profile sections">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`el-profile-tab ${
                  activeTab === tab.id ? 'el-profile-tab--active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {tab.id === 'credentials' && data?.stats?.certificateCount > 0 && (
                  <span className="el-profile-tab__count">{data.stats.certificateCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="el-profile-main">
        <div className="el-profile-container">
          {loading && (
            <div className="el-prof-card el-prof-loading">
              <div className="el-prof-spinner" aria-hidden="true" />
              <span>Loading your profile workspace...</span>
            </div>
          )}

          {!loading && error && (
            <div className="el-prof-card el-prof-err" role="alert">
              {error}
            </div>
          )}

          {!loading && !error && data && (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="el-prof-stack">
                  <div className="el-prof-kpi-grid">
                    <article className="el-prof-kpi">
                      <span className="el-prof-kpi__icon el-prof-kpi__icon--blue" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                        </svg>
                      </span>
                      <div>
                        <strong>{data.stats.enrolledCount}</strong>
                        <span>Courses Enrolled</span>
                      </div>
                    </article>

                    <article className="el-prof-kpi">
                      <span className="el-prof-kpi__icon el-prof-kpi__icon--emerald" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                      </span>
                      <div>
                        <strong>{data.stats.completedCount}</strong>
                        <span>Completed Tracks</span>
                      </div>
                    </article>

                    <article className="el-prof-kpi">
                      <span className="el-prof-kpi__icon el-prof-kpi__icon--indigo" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="20" x2="18" y2="10" />
                          <line x1="12" y1="20" x2="12" y2="4" />
                          <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                      </span>
                      <div>
                        <strong>
                          {data.stats.averageQuizScore !== null
                            ? `${data.stats.averageQuizScore}%`
                            : '—'}
                        </strong>
                        <span>Average Quiz Score</span>
                      </div>
                    </article>

                    <article className="el-prof-kpi">
                      <span className="el-prof-kpi__icon el-prof-kpi__icon--cyan" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="6" />
                          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                        </svg>
                      </span>
                      <div>
                        <strong>{data.stats.certificateCount}</strong>
                        <span>Verified Certificates</span>
                      </div>
                    </article>
                  </div>

                  <div className="el-profile-grid">
                    <section className="el-prof-card">
                      <div className="el-prof-head-row">
                        <div>
                          <h2>Recent Completions</h2>
                          <p className="el-prof-sub">Tracks where you finished all lessons &amp; quiz</p>
                        </div>
                        <button
                          type="button"
                          className="el-prof-link-btn"
                          onClick={() => setActiveTab('credentials')}
                        >
                          View archive →
                        </button>
                      </div>

                      {data.completedCourses.length > 0 ? (
                        <ul className="el-prof-course-list">
                          {data.completedCourses.slice(0, 4).map((c) => (
                            <li key={c.courseId} className="el-prof-course-item">
                              <div>
                                <span className="el-prof-course-cat">{c.category || 'Computer Science'}</span>
                                <strong>{c.title}</strong>
                                <small>Completed {formatDate(c.completedAt)}</small>
                              </div>
                              <span className="el-prof-score-pill">{c.bestQuizScore}% quiz</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="el-prof-empty-box">
                          <p>You haven’t completed a course yet. Finish all lessons and pass the 5-question quiz to record your first milestone.</p>
                          <Link to="/all-courses" className="el-prof-inline-cta">
                            Explore CS Tracks →
                          </Link>
                        </div>
                      )}
                    </section>

                    <section className="el-prof-card">
                      <div className="el-prof-head-row">
                        <div>
                          <h2>Earned Credentials</h2>
                          <p className="el-prof-sub">Shareable diploma links &amp; IDs</p>
                        </div>
                        <Link to="/certificates" className="el-prof-head-link">
                          Gallery →
                        </Link>
                      </div>

                      {data.certificates.length > 0 ? (
                        <ul className="el-prof-cert-mini-list">
                          {data.certificates.slice(0, 4).map((cert) => (
                            <li key={cert._id}>
                              <Link to={`/certificates/${cert._id}`} className="el-prof-cert-mini">
                                <div>
                                  <strong>{cert.courseTitle}</strong>
                                  <span>
                                    <code>{cert.certificateCode}</code> · {cert.quizScore}%
                                  </span>
                                </div>
                                <span className="el-prof-cert-mini__arrow" aria-hidden="true">→</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="el-prof-empty-box">
                          <p>Verified certificates unlock automatically when you complete any track.</p>
                          <Link to="/dashboard" className="el-prof-inline-cta">
                            Go to Dashboard →
                          </Link>
                        </div>
                      )}
                    </section>
                  </div>
                </div>
              )}

              {/* ACCOUNT DETAILS TAB */}
              {activeTab === 'account' && (
                <div className="el-profile-grid el-profile-grid--narrow">
                  <section className="el-prof-card">
                    <div className="el-prof-card-head">
                      <h2>Account Details</h2>
                      <p className="el-prof-sub">
                        Update how your name appears across courses and official certificates.
                      </p>
                    </div>

                    <form className="el-prof-form" onSubmit={handleSaveProfile}>
                      <div className="el-prof-field">
                        <label htmlFor="prof-name">Full name</label>
                        <input
                          id="prof-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                        <small className="el-prof-help">
                          Used as the recipient name on newly issued certificates.
                        </small>
                      </div>

                      <div className="el-prof-field">
                        <div className="el-prof-label-row">
                          <label htmlFor="prof-email">Email address</label>
                          <span className="el-prof-verified-chip">Primary</span>
                        </div>
                        <input id="prof-email" type="email" value={data.user.email} disabled />
                      </div>

                      <div className="el-prof-field">
                        <div className="el-prof-label-row">
                          <label htmlFor="prof-bio">Professional bio</label>
                          <span
                            className={`el-prof-counter ${
                              bioLen >= 280 ? 'el-prof-counter--warn' : ''
                            }`}
                          >
                            {bioLen} / 300
                          </span>
                        </div>
                        <textarea
                          id="prof-bio"
                          rows={4}
                          maxLength={300}
                          placeholder="Share your CS focus areas, current role, or learning goals..."
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                        />
                      </div>

                      {data.stats.certificateCount > 0 && (
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 9,
                            fontSize: '0.84rem',
                            color: '#36506b',
                            cursor: 'pointer',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={syncCertificateNames}
                            onChange={(e) => setSyncCertificateNames(e.target.checked)}
                            style={{ width: 16, height: 16 }}
                          />
                          <span>Also update my recipient name on existing certificates</span>
                        </label>
                      )}

                      {profileErr && (
                        <p className="el-prof-msg el-prof-msg--err" role="alert">
                          {profileErr}
                        </p>
                      )}
                      {profileMsg && (
                        <p className="el-prof-msg el-prof-msg--ok" role="status">
                          {profileMsg}
                        </p>
                      )}

                      <div className="el-prof-form-actions">
                        <button type="submit" className="el-prof-btn" disabled={savingProfile}>
                          {savingProfile ? 'Saving Changes...' : 'Save Changes'}
                        </button>
                      </div>
                    </form>
                  </section>

                  <aside className="el-prof-card el-prof-info-card">
                    <h3>Account Summary</h3>
                    <dl className="el-prof-dl">
                      <div>
                        <dt>Account Role</dt>
                        <dd>{user?.role === 'admin' ? 'Administrator' : 'Learner'}</dd>
                      </div>
                      <div>
                        <dt>Member Since</dt>
                        <dd>{memberSince || '—'}</dd>
                      </div>
                      <div>
                        <dt>Completed Tracks</dt>
                        <dd>{data.stats.completedCount}</dd>
                      </div>
                      <div>
                        <dt>Certificates Earned</dt>
                        <dd>{data.stats.certificateCount}</dd>
                      </div>
                    </dl>
                  </aside>
                </div>
              )}

              {/* SECURITY TAB */}
              {activeTab === 'security' && (
                <div className="el-profile-grid el-profile-grid--narrow">
                  <section className="el-prof-card">
                    <div className="el-prof-card-head">
                      <h2>Change Password</h2>
                      <p className="el-prof-sub">
                        Choose a strong, unique password to protect your account and credentials.
                      </p>
                    </div>

                    <form className="el-prof-form" onSubmit={handleChangePassword}>
                      <div className="el-prof-field">
                        <div className="el-prof-label-row">
                          <label htmlFor="prof-cur-pwd">Current password</label>
                          <button
                            type="button"
                            className="el-prof-toggle-pwd"
                            onClick={() => setShowPwd((v) => !v)}
                          >
                            {showPwd ? 'Hide passwords' : 'Show passwords'}
                          </button>
                        </div>
                        <input
                          id="prof-cur-pwd"
                          type={showPwd ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                      </div>

                      <div className="el-prof-field">
                        <label htmlFor="prof-new-pwd">New password</label>
                        <input
                          id="prof-new-pwd"
                          type={showPwd ? 'text' : 'password'}
                          autoComplete="new-password"
                          placeholder="At least 8 characters"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />

                        {newPassword && (
                          <div className="el-pwd-strength">
                            <div className="el-pwd-strength__bars" aria-hidden="true">
                              {[1, 2, 3, 4].map((seg) => (
                                <span
                                  key={seg}
                                  className={`el-pwd-bar ${
                                    strength.score >= seg ? `el-pwd-bar--${strength.tone}` : ''
                                  }`}
                                />
                              ))}
                            </div>
                            <span className={`el-pwd-label el-pwd-label--${strength.tone}`}>
                              {strength.label} password
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="el-prof-field">
                        <label htmlFor="prof-confirm-pwd">Confirm new password</label>
                        <input
                          id="prof-confirm-pwd"
                          type={showPwd ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                        />
                        {confirmNewPassword && confirmNewPassword !== newPassword && (
                          <small className="el-prof-help el-prof-help--err">
                            Passwords do not match yet.
                          </small>
                        )}
                      </div>

                      {pwdErr && (
                        <p className="el-prof-msg el-prof-msg--err" role="alert">
                          {pwdErr}
                        </p>
                      )}
                      {pwdMsg && (
                        <p className="el-prof-msg el-prof-msg--ok" role="status">
                          {pwdMsg}
                        </p>
                      )}

                      <div className="el-prof-form-actions">
                        <button
                          type="submit"
                          className="el-prof-btn el-prof-btn--dark"
                          disabled={savingPwd}
                        >
                          {savingPwd ? 'Updating Password...' : 'Update Password'}
                        </button>
                      </div>
                    </form>
                  </section>

                  <aside className="el-prof-card el-prof-info-card">
                    <h3>Password Guidelines</h3>
                    <ul className="el-prof-checks">
                      <li className={newPassword.length >= 8 ? 'is-met' : ''}>
                        At least 8 characters long
                      </li>
                      <li className={/[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) ? 'is-met' : ''}>
                        Mix of uppercase and lowercase letters
                      </li>
                      <li className={/\d/.test(newPassword) ? 'is-met' : ''}>
                        Includes at least one number
                      </li>
                      <li className={/[^A-Za-z0-9]/.test(newPassword) ? 'is-met' : ''}>
                        Includes a special character (!@#$...)
                      </li>
                    </ul>
                  </aside>
                </div>
              )}

              {/* CREDENTIALS TAB */}
              {activeTab === 'credentials' && (
                <div className="el-prof-stack">
                  <section className="el-prof-card">
                    <div className="el-prof-head-row">
                      <div>
                        <h2>Verified Certificates</h2>
                        <p className="el-prof-sub">Click any credential to open, print, or copy its verification URL</p>
                      </div>
                      <Link to="/certificates" className="el-prof-head-link">
                        Open full gallery →
                      </Link>
                    </div>

                    {data.certificates.length > 0 ? (
                      <div className="el-prof-cert-grid">
                        {data.certificates.map((cert) => (
                          <article key={cert._id} className="el-prof-cred-card">
                            <div className="el-prof-cred-card__top">
                              <span className="el-prof-cred-badge">Verified</span>
                              <span className="el-prof-score-pill">{cert.quizScore}% score</span>
                            </div>
                            <h3>{cert.courseTitle}</h3>
                            <p className="el-prof-cred-meta">
                              Issued {formatDate(cert.issuedAt)}
                            </p>
                            <code className="el-prof-cred-code">{cert.certificateCode}</code>
                            <div className="el-prof-cred-actions">
                              <Link to={`/certificates/${cert._id}`} className="el-prof-btn el-prof-btn--sm">
                                Open Diploma
                              </Link>
                              <Link to={`/verify/${cert.certificateCode}`} className="el-prof-link-outline">
                                Verify
                              </Link>
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <p className="el-prof-empty">
                        No certificates issued yet. Complete any track and pass its 5-question quiz to earn one.
                      </p>
                    )}
                  </section>

                  <section className="el-prof-card">
                    <div className="el-prof-card-head">
                      <h2>Completed Courses Archive</h2>
                      <p className="el-prof-sub">Full history of tracks you have mastered</p>
                    </div>

                    {data.completedCourses.length > 0 ? (
                      <ul className="el-prof-course-list">
                        {data.completedCourses.map((c) => (
                          <li key={c.courseId} className="el-prof-course-item">
                            <div>
                              <span className="el-prof-course-cat">{c.category || 'Computer Science'}</span>
                              <strong>{c.title}</strong>
                              <small>Completed on {formatDate(c.completedAt)}</small>
                            </div>
                            <span className="el-prof-score-pill">{c.bestQuizScore}% quiz</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="el-prof-empty">No completed courses yet.</p>
                    )}
                  </section>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
