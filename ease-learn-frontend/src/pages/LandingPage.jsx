import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseIcon from '../components/CourseIcon';
import brainMascot from '../assets/hero-mascot.png';
import './LandingPage.css';

const TRACK_CATEGORIES = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Professional'];

const FEATURES = [
  {
    id: 'tracks',
    tag: 'Self-paced',
    title: 'Structured, self-paced tracks',
    description:
      'Clear module sequences let you learn in focused 15-minute sessions or deep weekend sprints without losing momentum.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    wide: true,
    visual: 'pacing',
  },
  {
    id: 'quizzes',
    tag: 'Active recall',
    title: 'Interactive quizzes',
    description:
      'Check your understanding after every module with quick, auto-graded knowledge checks and instant explanations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    wide: false,
    visual: 'quiz',
  },
  {
    id: 'progress',
    tag: 'Visibility',
    title: 'Clear progress tracking',
    description:
      'See completed modules, best quiz scores, and exactly where to pick up next from one calm dashboard.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    wide: false,
    visual: 'bars',
  },
  {
    id: 'certificates',
    tag: 'Verified proof',
    title: 'Completion certificates',
    description:
      'Earn shareable certificates the moment you reach 100%, with a unique verification code for your resume and portfolio.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    wide: true,
    dark: true,
    visual: 'cert',
  },
];

const COMPARISON_POINTS = [
  {
    other: 'Long, unguided video playlists',
    ease: 'Clear bite-sized module sequences',
  },
  {
    other: 'Passive watching with no feedback',
    ease: 'Checkpoint quizzes with explanations',
  },
  {
    other: 'Hard to tell if you truly mastered it',
    ease: 'Progress dashboard & earned certificates',
  },
];

const STEPS = [
  {
    number: '01',
    badge: 'Takes 30 sec',
    title: 'Create your account',
    description: 'Sign up in seconds to unlock your personal dashboard and saved learning progress.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    number: '02',
    badge: '16 CS courses',
    title: 'Choose a learning track',
    description: 'Pick a structured path in web engineering, data science, applied AI, or design.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    number: '03',
    badge: 'Auto-issued at 100%',
    title: 'Learn, quiz, and certify',
    description: 'Complete modules at your own pace, pass checkpoint quizzes, and earn certificates.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
];

const PREVIEW_MODULES = [
  { id: 'html', name: 'HTML & Semantic Structure', meta: '4 lessons · 12 min' },
  { id: 'css', name: 'Modern CSS Layouts', meta: '6 lessons · 16 min' },
  { id: 'js', name: 'JavaScript Fundamentals', meta: '8 lessons · 18 min' },
  { id: 'react', name: 'React Components & State', meta: '7 lessons · 20 min' },
];

const PREVIEW_QUIZ = {
  tag: 'Module 3 Checkpoint',
  question: 'Which array method returns a new array containing only items that pass a test?',
  options: ['forEach()', 'filter()', 'push()'],
  correctIndex: 1,
  explanation: 'filter() runs your condition on every item and returns a brand-new array with only matches.',
};

const PREVIEW_HIGHLIGHTS = [
  {
    tab: 'modules',
    title: 'Interactive module roadmap',
    description: 'Click any module to check it off and watch your track progress update live.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    tab: 'quiz',
    title: 'Instant checkpoint quizzes',
    description: 'Verify understanding right after lessons with real-time grading and clear explanations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    tab: 'certificate',
    title: 'Earned certificates at 100%',
    description: 'Complete every module and pass the checkpoint to unlock a shareable certificate.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
];

const LandingPage = () => {
  const [previewTab, setPreviewTab] = useState('modules');
  const [completedIds, setCompletedIds] = useState(['html', 'css']);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [liveCourses, setLiveCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest('/courses')
      .then((res) => {
        if (active) setLiveCourses(Array.isArray(res.courses) ? res.courses : []);
      })
      .catch(() => {
        if (active) setLiveCourses([]);
      })
      .finally(() => {
        if (active) setCoursesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitting(true);
    try {
      const res = await apiRequest('/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email: cleaned, source: 'landing-page' }),
      });
      setNewsletterSubscribed(cleaned);
      setNewsletterMessage(res.message || 'Subscribed to Ease-Learn updates.');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterError(err.message || 'Unable to subscribe right now.');
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const visibleTracks = (
    activeCategory === 'All'
      ? liveCourses
      : liveCourses.filter((track) => track.level === activeCategory)
  ).slice(0, 4);

  const toggleModule = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quizPassed = selectedAnswer === PREVIEW_QUIZ.correctIndex;
  const totalSteps = PREVIEW_MODULES.length + 1;
  const doneSteps = completedIds.length + (quizPassed ? 1 : 0);
  const progressPercent = Math.round((doneSteps / totalSteps) * 100);
  const isTrackComplete = progressPercent === 100;

  const ringRadius = 23;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progressPercent / 100);

  const resetPreview = () => {
    setCompletedIds(['html', 'css']);
    setSelectedAnswer(null);
  };

  return (
    <div className="el-landing" id="top">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="el-hero">
          <div className="el-hero__bg" aria-hidden="true">
            <div className="el-hero__grid" />
            <div className="el-hero__glow el-hero__glow--one" />
            <div className="el-hero__glow el-hero__glow--two" />
          </div>

          <div className="el-container el-hero__layout">
            <div className="el-hero__copy">
              <div className="el-eyebrow">
                <span className="el-eyebrow__dot" aria-hidden="true" />
                <span>Smart, self-paced online learning</span>
              </div>

              <h1 className="el-hero__title">
                Learn smarter.
                <br />
                Build <span className="el-gradient-text">real skills.</span>
              </h1>

              <p className="el-hero__subtitle">
                Structured tracks, interactive quizzes, and measurable progress—all inside one
                calm, focused learning workspace designed to help you finish what you start.
              </p>

              <div className="el-hero__cta">
                <Link to="/login?mode=signup" className="el-btn el-btn--primary el-btn--lg">
                  Start Learning Free
                  <svg className="el-btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <a href="#tracks" className="el-btn el-btn--outline el-btn--lg">
                  Explore Tracks
                </a>
              </div>

              <ul className="el-trust-strip" aria-label="Platform highlights">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Structured paths
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Hands-on quizzes
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Shareable certificates
                </li>
              </ul>
            </div>

            {/* Hero Mascot Showcase */}
            <div className="el-hero__mascot-stage">
              <div className="el-mascot-orbit" aria-hidden="true" />
              <div className="el-mascot-halo" aria-hidden="true" />

              <img
                src={brainMascot}
                alt="Ease-Learn mascot: a friendly brain wearing round navy glasses, sitting on a stack of books while holding a ruler"
                className="el-mascot-img"
              />
              <div className="el-mascot-shadow" aria-hidden="true" />

              <div className="el-float-card el-float-card--mascot-top" aria-hidden="true">
                <span className="el-float-card__icon el-float-card__icon--cyan">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </span>
                <div>
                  <strong>Smart quizzes</strong>
                  <span>Instant checkpoints</span>
                </div>
              </div>

              <div className="el-float-card el-float-card--mascot-bottom" aria-hidden="true">
                <span className="el-float-card__icon el-float-card__icon--blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </span>
                <div>
                  <strong>Measured progress</strong>
                  <span>Track every module</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Workspace Preview */}
        <section className="el-section el-section--soft el-preview-section">
          <div className="el-container el-preview-layout">
            <div className="el-preview-copy">
              <p className="el-kicker">Inside Ease-Learn</p>
              <h2 className="el-section-title">One workspace to learn, measure, and certify</h2>
              <p className="el-section-subtitle">
                Every course brings bite-sized modules, checkpoint quizzes, and your certificate
                together in one distraction-free flow. Try the live preview—check off modules or
                take the quiz.
              </p>

              <div className="el-preview-highlights" role="tablist" aria-label="Workspace highlights">
                {PREVIEW_HIGHLIGHTS.map((item) => {
                  const active = previewTab === item.tab;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      className={`el-highlight-item ${active ? 'el-highlight-item--active' : ''}`}
                      onClick={() => setPreviewTab(item.tab)}
                    >
                      <span className="el-highlight-item__icon" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="el-highlight-item__body">
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </span>
                      <svg
                        className="el-highlight-item__chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="el-preview-stage">
              <div className="el-preview-backdrop" aria-hidden="true" />
              <div className="el-preview-glow" aria-hidden="true" />

              <div className="el-preview-card">
                <div className="el-preview-card__chrome">
                  <div className="el-window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="el-preview-url" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>ease-learn / web-dev</span>
                  </div>
                  <span
                    className={`el-status-pill ${isTrackComplete ? 'el-status-pill--complete' : ''}`}
                  >
                    {isTrackComplete ? 'Completed' : 'In Progress'}
                  </span>
                </div>

                <div className="el-preview-card__course">
                  <div>
                    <p className="el-preview-card__kicker">
                      Active Track · {doneSteps}/{totalSteps} steps done
                    </p>
                    <h3 className="el-preview-card__title">Web Development Bootcamp</h3>
                  </div>

                  <div className="el-ring-wrap" aria-label={`${progressPercent} percent complete`}>
                    <svg className="el-ring-svg" viewBox="0 0 56 56">
                      <defs>
                        <linearGradient id="elRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={isTrackComplete ? '#0f9f6e' : '#0066cc'} />
                          <stop offset="100%" stopColor={isTrackComplete ? '#34d399' : '#00a8e8'} />
                        </linearGradient>
                      </defs>
                      <circle className="el-ring-track" cx="28" cy="28" r={ringRadius} />
                      <circle
                        className="el-ring-fill"
                        cx="28"
                        cy="28"
                        r={ringRadius}
                        stroke="url(#elRingGrad)"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                      />
                    </svg>
                    <span className="el-ring-label">{progressPercent}%</span>
                  </div>
                </div>

                <div className="el-progress-bar" aria-hidden="true">
                  <div
                    className={`el-progress-bar__fill ${isTrackComplete ? 'el-progress-bar__fill--done' : ''}`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="el-preview-tabs" role="tablist" aria-label="Course preview sections">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === 'modules'}
                    className={`el-preview-tab ${previewTab === 'modules' ? 'el-preview-tab--active' : ''}`}
                    onClick={() => setPreviewTab('modules')}
                  >
                    <span>Modules</span>
                    <span className="el-tab-count">
                      {completedIds.length}/{PREVIEW_MODULES.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === 'quiz'}
                    className={`el-preview-tab ${previewTab === 'quiz' ? 'el-preview-tab--active' : ''}`}
                    onClick={() => setPreviewTab('quiz')}
                  >
                    <span>Quick Quiz</span>
                    {quizPassed && <span className="el-tab-dot" aria-label="passed" />}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === 'certificate'}
                    className={`el-preview-tab ${previewTab === 'certificate' ? 'el-preview-tab--active' : ''}`}
                    onClick={() => setPreviewTab('certificate')}
                  >
                    <span>Certificate</span>
                    {isTrackComplete && <span className="el-tab-dot" aria-label="unlocked" />}
                  </button>
                </div>

                <div className="el-preview-panel" role="tabpanel">
                  {previewTab === 'modules' && (
                    <ul className="el-module-list">
                      {PREVIEW_MODULES.map((mod, index) => {
                        const done = completedIds.includes(mod.id);
                        const firstIncomplete =
                          !done &&
                          PREVIEW_MODULES.slice(0, index).every((m) => completedIds.includes(m.id));
                        return (
                          <li key={mod.id}>
                            <button
                              type="button"
                              className={`el-module-item ${done ? 'el-module-item--done' : ''} ${
                                firstIncomplete ? 'el-module-item--active' : ''
                              }`}
                              onClick={() => toggleModule(mod.id)}
                              aria-pressed={done}
                            >
                              <span className="el-module-item__icon" aria-hidden="true">
                                {done ? (
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <span className="el-module-item__dot" />
                                )}
                              </span>
                              <span className="el-module-item__text">
                                <span className="el-module-item__name">{mod.name}</span>
                                <span className="el-module-item__meta">{mod.meta}</span>
                              </span>
                              <span className="el-module-item__state">
                                {done ? 'Done' : firstIncomplete ? 'Up next' : 'Start'}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {previewTab === 'quiz' && (
                    <div className="el-quiz-preview">
                      <div className="el-quiz-preview__head">
                        <span className="el-quiz-preview__tag">{PREVIEW_QUIZ.tag}</span>
                        {selectedAnswer !== null && (
                          <button
                            type="button"
                            className="el-quiz-reset"
                            onClick={() => setSelectedAnswer(null)}
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <p className="el-quiz-preview__question">{PREVIEW_QUIZ.question}</p>
                      <div className="el-quiz-options">
                        {PREVIEW_QUIZ.options.map((opt, idx) => {
                          const isSelected = selectedAnswer === idx;
                          const isRight = idx === PREVIEW_QUIZ.correctIndex;
                          let stateClass = '';
                          if (selectedAnswer !== null) {
                            if (isRight) stateClass = 'el-quiz-option--correct';
                            else if (isSelected) stateClass = 'el-quiz-option--wrong';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              className={`el-quiz-option ${stateClass}`}
                              onClick={() => setSelectedAnswer(idx)}
                            >
                              <span>{opt}</span>
                              {selectedAnswer !== null && isRight && (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              )}
                              {selectedAnswer !== null && isSelected && !isRight && (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {selectedAnswer !== null && (
                        <p className={`el-quiz-feedback ${quizPassed ? 'el-quiz-feedback--ok' : 'el-quiz-feedback--retry'}`}>
                          {quizPassed ? 'Nice work! ' : 'Almost! '}
                          {PREVIEW_QUIZ.explanation}
                        </p>
                      )}
                    </div>
                  )}

                  {previewTab === 'certificate' && (
                    <div
                      className={`el-cert-preview ${isTrackComplete ? 'el-cert-preview--unlocked' : ''}`}
                    >
                      <div className="el-cert-preview__badge" aria-hidden="true">
                        {isTrackComplete ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="6" />
                            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        )}
                      </div>
                      <p className="el-cert-preview__label">
                        {isTrackComplete ? 'Certificate Unlocked' : `${progressPercent}% Toward Certificate`}
                      </p>
                      <p className="el-cert-preview__title">Web Development Bootcamp</p>
                      <p className="el-cert-preview__note">
                        {isTrackComplete
                          ? 'Every module and checkpoint passed. Ready to download and share!'
                          : `Complete ${totalSteps - doneSteps} remaining ${
                              totalSteps - doneSteps === 1 ? 'step' : 'steps'
                            } in the preview above to unlock it.`}
                      </p>
                      {isTrackComplete && (
                        <span className="el-cert-code">ID · EL-PREVIEW-2025</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="el-preview-card__footer">
                  <span className="el-preview-hint">
                    Interactive preview ·{' '}
                    <button type="button" className="el-preview-reset-link" onClick={resetPreview}>
                      Reset
                    </button>
                  </span>
                  <Link to="/courses/web-development-bootcamp" className="el-preview-cta">
                    Open track
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Tracks */}
        <section className="el-section el-section--white" id="tracks">
          <div className="el-container">
            <div className="el-section-head">
              <div>
                <p className="el-kicker">Featured Learning Tracks</p>
                <h2 className="el-section-title">Structured paths built for momentum</h2>
                <p className="el-section-subtitle">
                  Filter by discipline and jump straight into hands-on modules, quizzes, and a
                  completion certificate.
                </p>
              </div>
              <Link to="/all-courses" className="el-text-link">
                View all {liveCourses.length > 0 ? liveCourses.length : ''} courses
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>

            {/* Level Filter Pills */}
            <div className="el-filter-bar" role="tablist" aria-label="Filter tracks by level">
              {TRACK_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`el-filter-pill ${active ? 'el-filter-pill--active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {coursesLoading ? (
              <div className="el-compare-card" style={{ padding: '42px 24px', textAlign: 'center', color: '#52657e' }}>
                Loading live Computer Science tracks from the database...
              </div>
            ) : visibleTracks.length === 0 ? (
              <div className="el-compare-card" style={{ padding: '42px 24px', textAlign: 'center', color: '#52657e' }}>
                No published courses available yet. Start MongoDB and run <code>npm run seed</code> inside <code>backend/</code>.
              </div>
            ) : (
            <div className={`el-tracks-grid ${visibleTracks.length === 1 ? 'el-tracks-grid--single' : ''}`}>
              {visibleTracks.map((track) => (
                <article key={track._id || track.slug} className={`el-track-card el-track-card--${track.accent || 'cobalt'}`}>
                  <div className={`el-track-card__banner el-track-card__banner--${track.accent || 'cobalt'}`}>
                    <div className="el-track-card__banner-grid" aria-hidden="true" />
                    <div className={`el-track-card__icon el-track-card__icon--${track.accent || 'cobalt'}`}>
                      <CourseIcon name={track.iconKey} />
                    </div>
                    <div className="el-track-card__badges">
                      <span className="el-track-badge">{track.category}</span>
                      <span className="el-track-badge el-track-badge--soft">{track.level}</span>
                    </div>
                  </div>

                  <div className="el-track-card__body">
                    <h3 className="el-track-card__title">{track.title}</h3>
                    <p className="el-track-card__desc">{track.summary}</p>

                    <div className="el-track-skills" aria-label="Key topics">
                      {(track.skills || []).map((skill) => (
                        <span key={skill} className="el-skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="el-track-card__meta-row">
                      <span>{track.lessonCount} lessons</span>
                      <span className="el-dot-sep" aria-hidden="true">·</span>
                      <span>{track.quizCount} quiz questions</span>
                      <span className="el-dot-sep" aria-hidden="true">·</span>
                      <span>{track.duration}</span>
                    </div>

                    <div className="el-track-card__footer">
                      <span className="el-track-instructor">
                        <span className="el-instructor-dot" aria-hidden="true">
                          {(track.instructor || 'E').charAt(0)}
                        </span>
                        {track.instructor}
                      </span>

                      <Link to={`/courses/${track.slug || track._id}`} className="el-track-card__link">
                        Explore track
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
          </div>
        </section>

        {/* Why Ease-Learn */}
        <section className="el-section el-section--soft el-why-section" id="features">
          <div className="el-container">
            <div className="el-section-head el-section-head--center">
              <p className="el-kicker">Why Ease-Learn</p>
              <h2 className="el-section-title">Everything you need to stay focused and finish</h2>
              <p className="el-section-subtitle">
                No clutter, no endless playlists—just structured curricula, active recall, and
                measurable mastery inside one calm workspace.
              </p>
            </div>

            <div className="el-features-grid">
              {FEATURES.map((feature) => (
                <article
                  key={feature.id}
                  className={`el-feature-card ${feature.wide ? 'el-feature-card--wide' : ''} ${
                    feature.dark ? 'el-feature-card--dark' : ''
                  }`}
                >
                  <div className="el-feature-card__content">
                    <div className="el-feature-card__top">
                      <div className="el-feature-card__icon">{feature.icon}</div>
                      <span className="el-feature-tag">{feature.tag}</span>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>

                  {feature.visual === 'pacing' && (
                    <div className="el-mini-pacing" aria-hidden="true">
                      <div className="el-mini-pacing__head">
                        <span>Weekly rhythm</span>
                        <span>15 min / session</span>
                      </div>
                      <div className="el-mini-pacing__days">
                        <div className="el-pace-pill el-pace-pill--done">
                          <span className="el-pace-dot" />
                          <strong>Mon</strong>
                          <small>M1</small>
                        </div>
                        <div className="el-pace-pill el-pace-pill--done">
                          <span className="el-pace-dot" />
                          <strong>Wed</strong>
                          <small>M2</small>
                        </div>
                        <div className="el-pace-pill el-pace-pill--active">
                          <span className="el-pace-dot" />
                          <strong>Fri</strong>
                          <small>M3</small>
                        </div>
                        <div className="el-pace-pill">
                          <span className="el-pace-dot" />
                          <strong>Sun</strong>
                          <small>Quiz</small>
                        </div>
                      </div>
                    </div>
                  )}

                  {feature.visual === 'quiz' && (
                    <div className="el-mini-quiz" aria-hidden="true">
                      <span className="el-mini-quiz__badge">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Auto-graded
                      </span>
                      <span className="el-mini-quiz__meta">Instant explanations</span>
                    </div>
                  )}

                  {feature.visual === 'bars' && (
                    <div className="el-mini-bars" aria-hidden="true">
                      <span style={{ height: '36%' }} />
                      <span style={{ height: '56%' }} />
                      <span style={{ height: '74%' }} />
                      <span style={{ height: '94%' }} className="el-mini-bars__peak" />
                    </div>
                  )}

                  {feature.visual === 'cert' && (
                    <div className="el-mini-cert" aria-hidden="true">
                      <div className="el-mini-cert__seal">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="6" />
                          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                        </svg>
                      </div>
                      <div className="el-mini-cert__lines">
                        <span className="el-mini-cert__eyebrow">Verified Certificate</span>
                        <strong>Auto-issued at 100%</strong>
                        <span className="el-mini-cert__id">EL-2025-VERIFY</span>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Compact Comparison Strip */}
            <div className="el-compare-card">
              <div className="el-compare-card__head">
                <div className="el-compare-col-label el-compare-col-label--muted">
                  Typical Video Platforms
                </div>
                <div className="el-compare-col-label el-compare-col-label--brand">
                  Ease-Learn Approach
                </div>
              </div>
              <ul className="el-compare-list">
                {COMPARISON_POINTS.map((row) => (
                  <li key={row.ease} className="el-compare-row">
                    <span className="el-compare-item el-compare-item--other">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                      {row.other}
                    </span>
                    <span className="el-compare-item el-compare-item--ease">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {row.ease}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="el-section el-section--white el-how-section" id="how-it-works">
          <div className="el-container">
            <div className="el-section-head el-section-head--center">
              <p className="el-kicker">How It Works</p>
              <h2 className="el-section-title">Start learning in three simple steps</h2>
              <p className="el-section-subtitle">
                From signup to your first earned certificate—every step stays structured, clear,
                and completely self-paced.
              </p>
            </div>

            <div className="el-steps-wrap">
              <div className="el-steps-line" aria-hidden="true" />
              <ol className="el-steps">
                {STEPS.map((step) => (
                  <li key={step.number} className="el-step">
                    <div className="el-step__top">
                      <span className="el-step__icon" aria-hidden="true">
                        {step.icon}
                      </span>
                      <span className="el-step__num">{step.number}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <span className="el-step__badge">{step.badge}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="el-how-cta">
              <Link to="/login?mode=signup" className="el-btn el-btn--primary el-btn--lg">
                Start step 01 — Create free account
                <svg className="el-btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA & Newsletter */}
        <section className="el-section el-cta-section" id="newsletter">
          <div className="el-container">
            <div className="el-cta-banner">
              <div className="el-cta-banner__glow" aria-hidden="true" />
              <div className="el-cta-banner__grid" aria-hidden="true" />

              <div className="el-cta-banner__copy">
                <span className="el-cta-eyebrow">Weekly Study Notes</span>
                <h2>Ready to build your next skill?</h2>
                <p>
                  Create your free account to start tracking progress—or subscribe for concise
                  study tips, new track releases, and weekend quiz challenges.
                </p>
                <div className="el-cta-banner__actions">
                  <Link to="/login?mode=signup" className="el-btn el-btn--white el-btn--lg">
                    Create Free Account
                  </Link>
                  <Link to="/login" className="el-btn el-btn--ghost-light el-btn--lg">
                    Sign In
                  </Link>
                </div>
              </div>

              <div className="el-newsletter-card">
                <div className="el-newsletter-card__head">
                  <span className="el-newsletter-card__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <div>
                    <h3>Get learning updates</h3>
                    <p>Short, practical notes straight to your inbox.</p>
                  </div>
                </div>

                {newsletterSubscribed ? (
                  <div className="el-newsletter-success" role="status">
                    <span className="el-newsletter-success__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <div>
                      <strong>You&apos;re on the list!</strong>
                      <p>
                        {newsletterMessage} (<span>{newsletterSubscribed}</span>)
                      </p>
                      <button
                        type="button"
                        className="el-newsletter-change"
                        onClick={() => {
                          setNewsletterSubscribed('');
                          setNewsletterMessage('');
                        }}
                      >
                        Use another email
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="el-newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
                    <label htmlFor="newsletter-email" className="el-sr-only">
                      Email address
                    </label>
                    <div className="el-newsletter-input-row">
                      <input
                        id="newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterError) setNewsletterError('');
                        }}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                      <button type="submit" className="el-newsletter-submit" disabled={newsletterSubmitting}>
                        {newsletterSubmitting ? 'Saving...' : 'Subscribe'}
                      </button>
                    </div>
                    {newsletterError && (
                      <p className="el-newsletter-error" role="alert">
                        {newsletterError}
                      </p>
                    )}
                    <p className="el-newsletter-note">
                      No spam, unsubscribe anytime.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
