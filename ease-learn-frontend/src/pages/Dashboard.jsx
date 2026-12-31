import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseIcon from '../components/CourseIcon';
import brainMascot from '../assets/hero-mascot.png';
import './Dashboard.css';

const Dashboard = () => {
  const { user: authUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiRequest('/user/dashboard');
      setData(res);
    } catch (err) {
      setError(err.message || 'Unable to load your dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const user = data?.user || authUser;
  const stats = data?.stats || {
    enrolledCount: 0,
    completedCount: 0,
    inProgressCount: 0,
    certificateCount: 0,
    averageQuizScore: null,
  };
  const enrollments = useMemo(() => data?.enrollments || [], [data]);
  const certificates = useMemo(() => data?.certificates || [], [data]);

  const filteredEnrollments = useMemo(() => {
    if (filter === 'in-progress') return enrollments.filter((e) => !e.isCompleted);
    if (filter === 'completed') return enrollments.filter((e) => e.isCompleted);
    return enrollments;
  }, [enrollments, filter]);

  const firstName = user?.name ? user.name.trim().split(' ')[0] : 'Learner';

  return (
    <div className="el-dash-page">
      <Navbar />

      {/* Welcome Banner */}
      <section className="el-dash-hero">
        <div className="el-dash-hero__grid" aria-hidden="true" />
        <div className="el-dash-container el-dash-hero__inner">
          <div className="el-dash-hero__copy">
            <span className="el-dash-eyebrow">Learner Dashboard</span>
            <h1>Welcome back, {firstName}</h1>
            <p>
              {stats.inProgressCount > 0
                ? `You have ${stats.inProgressCount} active CS ${
                    stats.inProgressCount === 1 ? 'track' : 'tracks'
                  } in progress. Pick up right where you left off.`
                : stats.completedCount > 0
                ? `You've completed ${stats.completedCount} ${
                    stats.completedCount === 1 ? 'course' : 'courses'
                  }. Ready to start your next CS track?`
                : 'Your personal workspace for tracking modules, quiz scores, and earned certificates.'}
            </p>
          </div>

          <div className="el-dash-hero__actions">
            <Link to="/all-courses" className="el-dash-btn el-dash-btn--white">
              Browse CS Courses
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link to="/profile" className="el-dash-btn el-dash-btn--ghost">
              Profile
            </Link>
          </div>
        </div>
      </section>

      <main className="el-dash-main">
        <div className="el-dash-container">
          {/* KPI Cards */}
          <section className="el-kpi-grid" aria-label="Learning statistics">
            <div className="el-kpi-card">
              <span className="el-kpi-icon el-kpi-icon--cobalt" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </span>
              <div>
                <span className="el-kpi-label">Enrolled Tracks</span>
                <strong className="el-kpi-value">{loading ? '—' : stats.enrolledCount}</strong>
              </div>
            </div>

            <div className="el-kpi-card">
              <span className="el-kpi-icon el-kpi-icon--emerald" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </span>
              <div>
                <span className="el-kpi-label">Completed</span>
                <strong className="el-kpi-value">{loading ? '—' : stats.completedCount}</strong>
              </div>
            </div>

            <div className="el-kpi-card">
              <span className="el-kpi-icon el-kpi-icon--cyan" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </span>
              <div>
                <span className="el-kpi-label">Avg Quiz Score</span>
                <strong className="el-kpi-value">
                  {loading
                    ? '—'
                    : stats.averageQuizScore !== null
                    ? `${stats.averageQuizScore}%`
                    : '—'}
                </strong>
              </div>
            </div>

            <div className="el-kpi-card">
              <span className="el-kpi-icon el-kpi-icon--indigo" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </span>
              <div>
                <span className="el-kpi-label">Certificates</span>
                <strong className="el-kpi-value">{loading ? '—' : stats.certificateCount}</strong>
              </div>
            </div>
          </section>

          {/* Error State */}
          {!loading && error && (
            <div className="el-dash-state el-dash-state--error" role="alert">
              <h3>Could not load dashboard data</h3>
              <p>{error}</p>
              <button type="button" className="el-dash-btn el-dash-btn--primary" onClick={loadDashboard}>
                Retry
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {loading && (
            <div className="el-dash-loading">
              <div className="el-skel-card" />
              <div className="el-skel-card" />
            </div>
          )}

          {/* Main Content Grid */}
          {!loading && !error && (
            <div className="el-dash-grid">
              {/* My Learning Column */}
              <section className="el-dash-section">
                <div className="el-dash-section__head">
                  <div>
                    <h2>My Learning</h2>
                    <p>Track lesson progress and resume your enrolled courses.</p>
                  </div>

                  {enrollments.length > 0 && (
                    <div className="el-dash-tabs" role="tablist" aria-label="Filter enrolled courses">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={filter === 'all'}
                        className={`el-dash-tab ${filter === 'all' ? 'el-dash-tab--active' : ''}`}
                        onClick={() => setFilter('all')}
                      >
                        All ({enrollments.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={filter === 'in-progress'}
                        className={`el-dash-tab ${filter === 'in-progress' ? 'el-dash-tab--active' : ''}`}
                        onClick={() => setFilter('in-progress')}
                      >
                        In Progress ({stats.inProgressCount})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={filter === 'completed'}
                        className={`el-dash-tab ${filter === 'completed' ? 'el-dash-tab--active' : ''}`}
                        onClick={() => setFilter('completed')}
                      >
                        Completed ({stats.completedCount})
                      </button>
                    </div>
                  )}
                </div>

                {enrollments.length === 0 ? (
                  <div className="el-dash-empty">
                    <img src={brainMascot} alt="" className="el-dash-empty__mascot" aria-hidden="true" />
                    <h3>No courses enrolled yet</h3>
                    <p>
                      Explore our 16 Computer Science courses—from Python fundamentals to
                      Distributed Systems and Generative AI.
                    </p>
                    <Link to="/all-courses" className="el-dash-btn el-dash-btn--primary">
                      Explore CS Catalog
                    </Link>
                  </div>
                ) : filteredEnrollments.length === 0 ? (
                  <div className="el-dash-empty el-dash-empty--compact">
                    <h3>Nothing in this filter yet</h3>
                    <p>Switch tabs to see your other enrolled courses.</p>
                    <button
                      type="button"
                      className="el-dash-btn el-dash-btn--outline"
                      onClick={() => setFilter('all')}
                    >
                      Show all ({enrollments.length})
                    </button>
                  </div>
                ) : (
                  <div className="el-enroll-list">
                    {filteredEnrollments.map((item) => (
                      <article key={item._id} className="el-enroll-item">
                        <div className={`el-enroll-item__icon el-enroll-item__icon--${item.accent || 'cobalt'}`}>
                          <CourseIcon name={item.iconKey} />
                        </div>

                        <div className="el-enroll-item__body">
                          <div className="el-enroll-item__meta">
                            <span>{item.category}</span>
                            <span>·</span>
                            <span>{item.level}</span>
                            {item.isCompleted && (
                              <span className="el-enroll-badge el-enroll-badge--done">Completed</span>
                            )}
                          </div>

                          <h3>{item.title}</h3>

                          <div className="el-enroll-progress-row">
                            <div className="el-enroll-bar" aria-hidden="true">
                              <div
                                className={`el-enroll-bar__fill ${
                                  item.isCompleted ? 'el-enroll-bar__fill--done' : ''
                                }`}
                                style={{ width: `${item.progressPercent}%` }}
                              />
                            </div>
                            <span className="el-enroll-pct">{item.progressPercent}%</span>
                          </div>

                          <div className="el-enroll-item__foot">
                            <span className="el-enroll-submeta">
                              {item.completedLessons}/{item.lessonCount} lessons
                              {item.bestQuizScore > 0 ? ` · Best quiz: ${item.bestQuizScore}%` : ''}
                            </span>

                            <Link
                              to={`/learn/${item.slug || item.courseId}`}
                              className="el-enroll-link"
                            >
                              {item.isCompleted ? 'Review course' : 'Continue learning'}
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              {/* Right Rail: Certificates & Quick Links */}
              <aside className="el-dash-rail">
                <section className="el-rail-card">
                  <div className="el-rail-card__head">
                    <h3>Earned Certificates</h3>
                    <span className="el-rail-count">{certificates.length}</span>
                  </div>

                  {certificates.length > 0 ? (
                    <ul className="el-cert-list">
                      {certificates.slice(0, 4).map((cert) => (
                        <li key={cert._id} className="el-cert-item">
                          <span className="el-cert-item__seal" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="8" r="6" />
                              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                            </svg>
                          </span>
                          <div>
                            <strong>{cert.courseTitle}</strong>
                            <span>{cert.certificateCode}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="el-rail-empty">
                      Complete all lessons and pass the course quiz to unlock your first certificate.
                    </p>
                  )}
                </section>

                <section className="el-rail-card">
                  <h3>Quick Actions</h3>
                  <div className="el-quick-links">
                    <Link to="/all-courses">
                      <span>Explore CS Catalog</span>
                      <span>→</span>
                    </Link>
                    <Link to="/certificates">
                      <span>My Certificates</span>
                      <span>→</span>
                    </Link>
                    <Link to="/profile">
                      <span>Account &amp; Profile</span>
                      <span>→</span>
                    </Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin/dashboard" className="el-quick-link--admin">
                        <span>Open Admin Portal</span>
                        <span>→</span>
                      </Link>
                    )}
                  </div>
                </section>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
