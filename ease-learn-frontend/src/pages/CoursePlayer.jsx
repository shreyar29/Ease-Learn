import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import CourseIcon from '../components/CourseIcon';
import DiplomaCard from '../components/DiplomaCard';
import './CoursePlayer.css';

const isSafeExternalUrl = (raw) => {
  try {
    const parsed = new URL(String(raw || '').trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (_err) {
    return false;
  }
};

const renderInline = (text) => {
  const tokens = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="el-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

const LessonContent = ({ content }) => {
  const blocks = useMemo(() => {
    const raw = String(content || '').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim() || 'code';
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        out.push({ type: 'code', lang, text: codeLines.join('\n') });
        continue;
      }

      if (!line.trim()) {
        i += 1;
        continue;
      }

      if (line.startsWith('## ')) {
        out.push({ type: 'h2', text: line.slice(3).trim() });
        i += 1;
        continue;
      }

      if (line.startsWith('> ')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          quoteLines.push(lines[i].slice(2).trim());
          i += 1;
        }
        out.push({ type: 'callout', text: quoteLines.join(' ') });
        continue;
      }

      if (line.startsWith('- ')) {
        const items = [];
        while (i < lines.length && lines[i].startsWith('- ')) {
          items.push(lines[i].slice(2).trim());
          i += 1;
        }
        out.push({ type: 'ul', items });
        continue;
      }

      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s+/, '').trim());
          i += 1;
        }
        out.push({ type: 'ol', items });
        continue;
      }

      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].startsWith('```') &&
        !lines[i].startsWith('## ') &&
        !lines[i].startsWith('> ') &&
        !lines[i].startsWith('- ') &&
        !/^\d+\.\s+/.test(lines[i])
      ) {
        para.push(lines[i].trim());
        i += 1;
      }
      out.push({ type: 'p', text: para.join(' ') });
    }

    return out;
  }, [content]);

  return (
    <div className="el-lesson-content">
      {blocks.map((block, idx) => {
        if (block.type === 'h2') {
          return (
            <h2 key={idx} className="el-lc-h2">
              {block.text}
            </h2>
          );
        }
        if (block.type === 'code') {
          return (
            <div key={idx} className="el-code-block">
              <div className="el-code-block__head">
                <span>{block.lang}</span>
              </div>
              <pre>
                <code>{block.text}</code>
              </pre>
            </div>
          );
        }
        if (block.type === 'callout') {
          return (
            <div key={idx} className="el-lc-callout">
              <span className="el-lc-callout__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </span>
              <p>{renderInline(block.text)}</p>
            </div>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={idx} className="el-lc-list">
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={idx} className="el-lc-list el-lc-list--ol">
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={idx} className="el-lc-p">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
};

const CoursePlayer = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [certificate, setCertificate] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [needsEnroll, setNeedsEnroll] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  const [activeView, setActiveView] = useState('lesson'); // 'lesson' | 'quiz' | 'certificate'
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Inline lesson knowledge check state (keyed by lessonId)
  const [checkAnswers, setCheckAnswers] = useState({});

  // Quiz state
  const [answers, setAnswers] = useState({});
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [quizError, setQuizError] = useState('');

  const loadCoursePlayer = useCallback(async () => {
    setLoading(true);
    setError('');
    setNeedsEnroll(false);
    try {
      const res = await apiRequest(`/courses/${courseId}/learn`);
      setCourse(res.course);
      setEnrollment(res.enrollment);
      setCertificate(res.certificate || null);

      const lessons = res.course.lessons || [];
      const savedId = res.enrollment?.lastLessonId;
      const found = lessons.find((l) => String(l._id) === String(savedId));
      setActiveLessonId(found ? String(found._id) : lessons[0] ? String(lessons[0]._id) : null);
      if (lessons.length === 0 && (res.course.quiz || []).length > 0) {
        setActiveView('quiz');
      } else {
        setActiveView('lesson');
      }
    } catch (err) {
      if (err.status === 403) {
        setNeedsEnroll(true);
      } else {
        setError(err.message || 'Unable to load this course player.');
      }
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    loadCoursePlayer();
  }, [loadCoursePlayer]);

  const handleEnrollAndStart = async () => {
    setEnrolling(true);
    setError('');
    try {
      await apiRequest(`/courses/${courseId}/enroll`, { method: 'POST' });
      await loadCoursePlayer();
    } catch (err) {
      setError(err.message || 'Could not enroll in this course.');
    } finally {
      setEnrolling(false);
    }
  };

  const lessons = useMemo(() => course?.lessons || [], [course]);
  const quizQuestions = useMemo(() => course?.quiz || [], [course]);
  const completedSet = useMemo(
    () => new Set((enrollment?.completedLessonIds || []).map(String)),
    [enrollment]
  );

  const activeLessonIndex = lessons.findIndex((l) => String(l._id) === String(activeLessonId));
  const activeLesson = activeLessonIndex >= 0 ? lessons[activeLessonIndex] : null;
  const isActiveLessonDone = activeLesson ? completedSet.has(String(activeLesson._id)) : false;

  const progressPercent = enrollment?.progressPercent || 0;
  const isCourseDone = Boolean(enrollment?.isCompleted);

  const handleToggleLesson = async (lessonId, forcedValue = undefined) => {
    if (!course) return;
    setTogglingId(String(lessonId));
    try {
      const res = await apiRequest(`/courses/${course.slug || course._id}/lessons/${lessonId}/toggle`, {
        method: 'POST',
        body: JSON.stringify(
          typeof forcedValue === 'boolean' ? { completed: forcedValue } : {}
        ),
      });
      setEnrollment(res.enrollment);
      if (res.certificate) setCertificate(res.certificate);
    } catch (err) {
      setError(err.message || 'Unable to update lesson status.');
    } finally {
      setTogglingId(null);
    }
  };

  const selectLesson = (lessonId) => {
    setActiveLessonId(String(lessonId));
    setActiveView('lesson');
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (activeLessonIndex < lessons.length - 1) {
      selectLesson(lessons[activeLessonIndex + 1]._id);
    } else if (quizQuestions.length > 0) {
      setActiveView('quiz');
      setSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (certificate) {
      setActiveView('certificate');
      setSidebarOpen(false);
    }
  };

  const handlePrev = () => {
    if (activeLessonIndex > 0) {
      selectLesson(lessons[activeLessonIndex - 1]._id);
    }
  };

  const handleSelectCheckOption = (lessonId, optionIdx) => {
    setCheckAnswers((prev) => ({ ...prev, [String(lessonId)]: optionIdx }));
  };

  const handleResetCheck = (lessonId) => {
    setCheckAnswers((prev) => {
      const next = { ...prev };
      delete next[String(lessonId)];
      return next;
    });
  };

  const handleSelectAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [String(questionId)]: optionIndex }));
    if (quizError) setQuizError('');
  };

  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    if (!course) return;

    const answeredCount = quizQuestions.filter((q) => answers[String(q._id)] !== undefined).length;
    if (answeredCount < quizQuestions.length) {
      setQuizError(`Please answer all ${quizQuestions.length} questions before submitting.`);
      return;
    }

    setSubmittingQuiz(true);
    setQuizError('');
    try {
      const res = await apiRequest(`/courses/${course.slug || course._id}/quiz/submit`, {
        method: 'POST',
        body: JSON.stringify({ answers }),
      });
      setQuizResult(res);
      setEnrollment(res.enrollment);
      if (res.certificate) setCertificate(res.certificate);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setQuizError(err.message || 'Unable to submit quiz.');
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const handleRetakeQuiz = () => {
    setQuizResult(null);
    setAnswers({});
    setQuizError('');
  };

  if (loading) {
    return (
      <div className="el-player-state">
        <div className="el-player-state__card">
          <div className="el-player-spinner" aria-hidden="true" />
          <h2>Loading your workspace...</h2>
          <p>Fetching course lessons and your saved progress.</p>
        </div>
      </div>
    );
  }

  if (needsEnroll) {
    return (
      <div className="el-player-state">
        <div className="el-player-state__card">
          <h2>Enroll to start learning</h2>
          <p>Enroll in this course for free to unlock all lessons, graded quizzes, and certificates.</p>
          {error && <p className="el-player-error" role="alert">{error}</p>}
          <div className="el-player-state__actions">
            <button
              type="button"
              className="el-p-btn el-p-btn--primary"
              onClick={handleEnrollAndStart}
              disabled={enrolling}
            >
              {enrolling ? 'Enrolling...' : 'Enroll & Start Course'}
            </button>
            <Link to={`/courses/${courseId}`} className="el-p-btn el-p-btn--outline">
              Back to course details
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="el-player-state">
        <div className="el-player-state__card" role="alert">
          <h2>Unable to open course</h2>
          <p>{error || 'Course not found.'}</p>
          <div className="el-player-state__actions">
            <Link to="/dashboard" className="el-p-btn el-p-btn--primary">
              Back to Dashboard
            </Link>
            <Link to="/all-courses" className="el-p-btn el-p-btn--outline">
              Browse CS Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const answeredCount = quizQuestions.filter((q) => answers[String(q._id)] !== undefined).length;

  return (
    <div className="el-player">
      {/* Sticky Top Player Bar */}
      <header className="el-player-bar">
        <div className="el-player-bar__left">
          <button
            type="button"
            className="el-player-menu-btn"
            aria-label={sidebarOpen ? 'Close syllabus' : 'Open syllabus'}
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <Link to="/dashboard" className="el-player-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Dashboard</span>
          </Link>

          <div className="el-player-bar__divider" aria-hidden="true" />

          <div className="el-player-bar__title-wrap">
            <span className="el-player-bar__cat">{course.category}</span>
            <strong>{course.title}</strong>
          </div>
        </div>

        <div className="el-player-bar__right">
          <div className="el-player-progress">
            <div className="el-player-progress__bar" aria-hidden="true">
              <div
                className={`el-player-progress__fill ${isCourseDone ? 'el-player-progress__fill--done' : ''}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="el-player-progress__pct">{progressPercent}%</span>
          </div>
          {isCourseDone && <span className="el-player-pill-done">Completed</span>}
        </div>
      </header>

      <div className="el-player-shell">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="el-player-backdrop"
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Syllabus */}
        <aside className={`el-player-sidebar ${sidebarOpen ? 'el-player-sidebar--open' : ''}`}>
          <div className="el-ps-head">
            <span className={`el-ps-icon el-ps-icon--${course.accent || 'cobalt'}`}>
              <CourseIcon name={course.iconKey} />
            </span>
            <div>
              <span className="el-ps-meta">
                {course.level} · {course.duration}
              </span>
              <strong className="el-ps-count">
                {completedSet.size}/{lessons.length} lessons completed
              </strong>
            </div>
          </div>

          <div className="el-ps-group">
            <p className="el-ps-label">Modules</p>
            <ol className="el-ps-list">
              {lessons.map((lesson, idx) => {
                const done = completedSet.has(String(lesson._id));
                const active = activeView === 'lesson' && String(activeLessonId) === String(lesson._id);
                return (
                  <li key={lesson._id}>
                    <button
                      type="button"
                      className={`el-ps-item ${active ? 'el-ps-item--active' : ''} ${
                        done ? 'el-ps-item--done' : ''
                      }`}
                      onClick={() => selectLesson(lesson._id)}
                    >
                      <span className="el-ps-check" aria-hidden="true">
                        {done ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        ) : (
                          String(idx + 1)
                        )}
                      </span>
                      <span className="el-ps-text">
                        <strong>{lesson.title}</strong>
                        <small>{lesson.duration}</small>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {quizQuestions.length > 0 && (
            <div className="el-ps-group">
              <p className="el-ps-label">Assessment</p>
              <button
                type="button"
                className={`el-ps-item ${activeView === 'quiz' ? 'el-ps-item--active' : ''} ${
                  enrollment?.quizPassed ? 'el-ps-item--done' : ''
                }`}
                onClick={() => {
                  setActiveView('quiz');
                  setSidebarOpen(false);
                }}
              >
                <span className="el-ps-check" aria-hidden="true">
                  {enrollment?.quizPassed ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    'Q'
                  )}
                </span>
                <span className="el-ps-text">
                  <strong>Course Quiz</strong>
                  <small>
                    {enrollment?.quizPassed
                      ? `Passed · Best ${enrollment.bestQuizScore}%`
                      : `${quizQuestions.length} questions · Pass ${course.passingScore}%`}
                  </small>
                </span>
              </button>
            </div>
          )}

          <div className="el-ps-group">
            <p className="el-ps-label">Reward</p>
            <button
              type="button"
              className={`el-ps-item ${activeView === 'certificate' ? 'el-ps-item--active' : ''} ${
                certificate ? 'el-ps-item--done' : ''
              }`}
              onClick={() => {
                setActiveView('certificate');
                setSidebarOpen(false);
              }}
            >
              <span className="el-ps-check" aria-hidden="true">
                {certificate ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M15.4 12.2 16.5 21 12 18.5 7.5 21l1.1-8.8" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                )}
              </span>
              <span className="el-ps-text">
                <strong>Certificate</strong>
                <small>{certificate ? 'Unlocked & ready!' : 'Complete course to unlock'}</small>
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content Pane */}
        <main className="el-player-main">
          {certificate && activeView !== 'certificate' && (
            <div className="el-cert-banner">
              <div>
                <strong>Course completed — Certificate unlocked!</strong>
                <span>Verification code: {certificate.certificateCode}</span>
              </div>
              <button
                type="button"
                className="el-p-btn el-p-btn--white"
                onClick={() => setActiveView('certificate')}
              >
                View Certificate
              </button>
            </div>
          )}

          {/* LESSON VIEW */}
          {activeView === 'lesson' && activeLesson && (
            <article className="el-lesson-card">
              <div className="el-lesson-head">
                <div className="el-lesson-meta">
                  <span className="el-lesson-pill">
                    Lesson {activeLessonIndex + 1} of {lessons.length}
                  </span>
                  <span className="el-lesson-dur">{activeLesson.duration}</span>
                </div>
                <h1>{activeLesson.title}</h1>
              </div>

              <LessonContent content={activeLesson.content} />

              {activeLesson.check &&
                activeLesson.check.question &&
                Array.isArray(activeLesson.check.options) &&
                activeLesson.check.options.length >= 2 && (() => {
                  const lessonKey = String(activeLesson._id);
                  const chosen = checkAnswers[lessonKey];
                  const hasAnswered = chosen !== undefined;
                  const isCorrect = hasAnswered && chosen === activeLesson.check.correctIndex;
                  return (
                    <section
                      className={`el-check-card ${
                        hasAnswered
                          ? isCorrect
                            ? 'el-check-card--ok'
                            : 'el-check-card--wrong'
                          : ''
                      }`}
                      aria-label="Lesson knowledge check"
                    >
                      <div className="el-check-card__head">
                        <div className="el-check-card__title-wrap">
                          <span className="el-check-card__badge">Knowledge Check</span>
                          <span className="el-check-card__hint">
                            Quick self-check · Instant feedback
                          </span>
                        </div>
                        {hasAnswered && (
                          <button
                            type="button"
                            className="el-check-card__reset"
                            onClick={() => handleResetCheck(lessonKey)}
                          >
                            Reset
                          </button>
                        )}
                      </div>

                      <h3 className="el-check-card__q">{activeLesson.check.question}</h3>

                      <div className="el-check-options">
                        {activeLesson.check.options.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          const isAnswerKey = oIdx === activeLesson.check.correctIndex;
                          let cls = 'el-check-opt';
                          if (hasAnswered) {
                            if (isAnswerKey) cls += ' el-check-opt--correct';
                            else if (selected) cls += ' el-check-opt--wrong';
                            else cls += ' el-check-opt--dim';
                          }
                          return (
                            <button
                              key={`${lessonKey}-opt-${oIdx}`}
                              type="button"
                              className={cls}
                              onClick={() => handleSelectCheckOption(lessonKey, oIdx)}
                            >
                              <span className="el-check-opt__letter">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span className="el-check-opt__text">{opt}</span>
                              {hasAnswered && isAnswerKey && (
                                <span className="el-check-opt__mark" aria-label="Correct answer">
                                  ✓
                                </span>
                              )}
                              {hasAnswered && selected && !isAnswerKey && (
                                <span className="el-check-opt__mark" aria-label="Incorrect choice">
                                  ✕
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div
                          className={`el-check-feedback ${
                            isCorrect ? 'el-check-feedback--ok' : 'el-check-feedback--wrong'
                          }`}
                          role="status"
                        >
                          <strong>
                            {isCorrect ? 'Spot on!' : 'Not quite — review the answer above.'}
                          </strong>
                          {activeLesson.check.explanation && (
                            <p>{activeLesson.check.explanation}</p>
                          )}
                        </div>
                      )}
                    </section>
                  );
                })()}

              {activeLesson.videoUrl && isSafeExternalUrl(activeLesson.videoUrl) && (
                <a
                  href={activeLesson.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="el-lesson-video-link"
                >
                  Open supplementary video resource ↗
                </a>
              )}

              <div className="el-lesson-actions">
                <button
                  type="button"
                  className={`el-p-btn ${isActiveLessonDone ? 'el-p-btn--done' : 'el-p-btn--primary'}`}
                  disabled={togglingId === String(activeLesson._id)}
                  onClick={() => handleToggleLesson(activeLesson._id)}
                >
                  {togglingId === String(activeLesson._id)
                    ? 'Saving...'
                    : isActiveLessonDone
                    ? '✓ Completed (Click to undo)'
                    : 'Mark Lesson Complete'}
                </button>

                <div className="el-lesson-nav">
                  <button
                    type="button"
                    className="el-p-btn el-p-btn--outline"
                    disabled={activeLessonIndex <= 0}
                    onClick={handlePrev}
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className="el-p-btn el-p-btn--navy"
                    onClick={handleNext}
                  >
                    {activeLessonIndex < lessons.length - 1
                      ? 'Next Lesson →'
                      : quizQuestions.length > 0
                      ? 'Go to Quiz →'
                      : 'View Certificate →'}
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* QUIZ VIEW */}
          {activeView === 'quiz' && (
            <section className="el-lesson-card">
              <div className="el-lesson-head">
                <div className="el-lesson-meta">
                  <span className="el-lesson-pill">Course Assessment</span>
                  <span className="el-lesson-dur">
                    Pass threshold: {course.passingScore}%
                    {enrollment?.bestQuizScore > 0 ? ` · Best: ${enrollment.bestQuizScore}%` : ''}
                  </span>
                </div>
                <h1>{course.title} — Quiz</h1>
              </div>

              {quizResult ? (
                <div className="el-quiz-results">
                  <div
                    className={`el-quiz-summary ${
                      quizResult.passed ? 'el-quiz-summary--pass' : 'el-quiz-summary--fail'
                    }`}
                  >
                    <div>
                      <span className="el-quiz-summary__label">
                        {quizResult.passed ? 'Congratulations — You passed!' : 'Not quite yet'}
                      </span>
                      <h2>
                        {quizResult.score}% ({quizResult.correctCount}/{quizResult.totalQuestions} correct)
                      </h2>
                      <p>
                        {quizResult.passed
                          ? certificate
                            ? 'Your course certificate is now unlocked!'
                            : 'Complete any remaining lessons to unlock your certificate.'
                          : `You need at least ${quizResult.passingScore}% to pass. Review the explanations below and try again.`}
                      </p>
                    </div>
                    <div className="el-quiz-summary__actions">
                      {certificate && (
                        <button
                          type="button"
                          className="el-p-btn el-p-btn--primary"
                          onClick={() => setActiveView('certificate')}
                        >
                          View Certificate
                        </button>
                      )}
                      <button
                        type="button"
                        className="el-p-btn el-p-btn--outline"
                        onClick={handleRetakeQuiz}
                      >
                        Retake Quiz
                      </button>
                    </div>
                  </div>

                  <div className="el-quiz-review">
                    {quizResult.results.map((item, idx) => (
                      <div
                        key={item.questionId}
                        className={`el-review-item ${
                          item.isCorrect ? 'el-review-item--ok' : 'el-review-item--wrong'
                        }`}
                      >
                        <div className="el-review-head">
                          <span>Question {idx + 1}</span>
                          <strong>{item.isCorrect ? 'Correct' : 'Incorrect'}</strong>
                        </div>
                        <p className="el-review-q">{item.question}</p>
                        {item.explanation && (
                          <p className="el-review-exp">{item.explanation}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <form className="el-quiz-form" onSubmit={handleSubmitQuiz}>
                  {quizError && (
                    <p className="el-player-error" role="alert">
                      {quizError}
                    </p>
                  )}

                  {quizQuestions.map((q, qIdx) => (
                    <fieldset key={q._id} className="el-q-block">
                      <legend>
                        <span className="el-q-num">{qIdx + 1}</span>
                        <span>{q.question}</span>
                      </legend>
                      <div className="el-q-options">
                        {q.options.map((opt, oIdx) => {
                          const selected = answers[String(q._id)] === oIdx;
                          return (
                            <label
                              key={opt}
                              className={`el-q-option ${selected ? 'el-q-option--selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name={`q-${q._id}`}
                                checked={selected}
                                onChange={() => handleSelectAnswer(q._id, oIdx)}
                              />
                              <span>{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}

                  <div className="el-quiz-submit-row">
                    <span className="el-quiz-count">
                      {answeredCount} of {quizQuestions.length} answered
                    </span>
                    <button
                      type="submit"
                      className="el-p-btn el-p-btn--primary"
                      disabled={submittingQuiz}
                    >
                      {submittingQuiz ? 'Grading...' : 'Submit Quiz'}
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}

          {/* CERTIFICATE VIEW */}
          {activeView === 'certificate' && (
            <section className="el-lesson-card">
              {certificate ? (
                <div className="el-cert-unlocked">
                  <DiplomaCard certificate={certificate} />

                  <div className="el-cert-actions" style={{ marginTop: 22 }}>
                    <Link to={`/certificates/${certificate._id}`} className="el-p-btn el-p-btn--primary">
                      Open Full Certificate Page
                    </Link>
                    <button
                      type="button"
                      className="el-p-btn el-p-btn--outline"
                      onClick={() => window.print()}
                    >
                      Print / Save as PDF
                    </button>
                  </div>
                </div>
              ) : (
                <div className="el-cert-locked">
                  <span className="el-cert-locked__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                  </span>
                  <h2>Certificate locked ({progressPercent}% complete)</h2>
                  <p>
                    Complete all {lessons.length} lessons
                    {quizQuestions.length > 0
                      ? ` and score at least ${course.passingScore}% on the course quiz`
                      : ''}{' '}
                    to automatically unlock your verified certificate.
                  </p>
                  <button
                    type="button"
                    className="el-p-btn el-p-btn--primary"
                    onClick={() => setActiveView(lessons.length > 0 ? 'lesson' : 'quiz')}
                  >
                    Continue Learning
                  </button>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default CoursePlayer;
