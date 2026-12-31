import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseIcon from '../components/CourseIcon';
import './CourseDetails.css';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [enrollMessage, setEnrollMessage] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setEnrollMessage('');

    apiRequest(`/courses/${id}`)
      .then((res) => {
        if (!active) return;
        setCourse(res.course);
        setEnrollment(res.enrollment || null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Course could not be loaded.');
        setCourse(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/signup');
      return;
    }
    setEnrolling(true);
    setEnrollMessage('');
    try {
      const res = await apiRequest(`/courses/${course.slug || course._id}/enroll`, {
        method: 'POST',
      });
      setEnrollment(res.enrollment);
      setEnrollMessage('Enrolled! Your progress is now tracked on your dashboard.');
    } catch (err) {
      setEnrollMessage(err.message || 'Unable to enroll right now.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="el-detail-page">
        <Navbar />
        <main className="el-detail-not-found">
          <h1>Loading course...</h1>
          <p>Fetching live syllabus details from the server.</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="el-detail-page">
        <Navbar />
        <main className="el-detail-not-found">
          <h1>Course unavailable</h1>
          <p>{error || 'The course you are looking for does not exist.'}</p>
          <Link to="/all-courses" className="el-detail-btn el-detail-btn--primary">
            Browse all CS courses
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="el-detail-page">
      <Navbar />

      <section className={`el-detail-hero el-detail-hero--${course.accent || 'cobalt'}`}>
        <div className="el-detail-hero__grid" aria-hidden="true" />
        <div className="el-detail-container el-detail-hero__inner">
          <div>
            <Link to="/all-courses" className="el-detail-back">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              All CS Courses
            </Link>

            <div className="el-detail-badges">
              <span className="el-detail-badge">{course.category}</span>
              <span className="el-detail-badge el-detail-badge--level">{course.level}</span>
            </div>

            <h1>{course.title}</h1>
            <p className="el-detail-lead">{course.summary}</p>

            <div className="el-detail-meta">
              <span>Instructor: <strong>{course.instructor}</strong></span>
              <span>·</span>
              <span>{course.lessonCount} lessons</span>
              <span>·</span>
              <span>{course.quizCount} quiz questions</span>
              <span>·</span>
              <span>{course.duration}</span>
            </div>
          </div>

          <div className="el-detail-icon-box" aria-hidden="true">
            <CourseIcon name={course.iconKey} />
          </div>
        </div>
      </section>

      <main className="el-detail-main">
        <div className="el-detail-container el-detail-layout">
          <div className="el-detail-content">
            <section className="el-detail-card">
              <h2>About this course</h2>
              <p>{course.description}</p>
            </section>

            {course.outcomes?.length > 0 && (
              <section className="el-detail-card">
                <h2>What you&apos;ll learn</h2>
                <ul className="el-outcome-list">
                  {course.outcomes.map((item) => (
                    <li key={item}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="el-detail-card">
              <div className="el-syllabus-head">
                <h2>Syllabus</h2>
                <span>{course.lessons?.length || 0} modules</span>
              </div>
              {course.lessons?.length > 0 ? (
                <ol className="el-syllabus-list">
                  {course.lessons.map((lesson, idx) => (
                    <li key={lesson._id || lesson.title} className="el-syllabus-item">
                      <span className="el-syllabus-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="el-syllabus-title">{lesson.title}</span>
                      <span className="el-syllabus-dur">{lesson.duration}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p>No lessons have been added to this course yet.</p>
              )}
            </section>
          </div>

          <aside className="el-detail-sidebar">
            <div className="el-enroll-card">
              <p className="el-enroll-kicker">Self-paced CS Track</p>
              <h3>{enrollment ? `Enrolled · ${enrollment.progressPercent}%` : 'Start this course'}</h3>
              <p className="el-enroll-note">
                {enrollment
                  ? 'You are enrolled in this course. View your progress and quiz results from your dashboard.'
                  : 'Create a free account or sign in to save progress, take graded quizzes, and earn your certificate.'}
              </p>

              {enrollment ? (
                <Link to={`/learn/${course.slug || course._id}`} className="el-detail-btn el-detail-btn--primary">
                  Continue Learning →
                </Link>
              ) : (
                <button
                  type="button"
                  className="el-detail-btn el-detail-btn--primary"
                  style={{ border: 0, cursor: 'pointer' }}
                  onClick={handleEnroll}
                  disabled={enrolling}
                >
                  {enrolling ? 'Enrolling...' : isAuthenticated ? 'Enroll Free' : 'Sign up & Enroll Free'}
                </button>
              )}

              {!isAuthenticated && (
                <Link to="/login" className="el-detail-btn el-detail-btn--outline">
                  Already enrolled? Sign in
                </Link>
              )}

              {enrollMessage && <p role="status" style={{ marginTop: 10, fontSize: '0.84rem', color: '#0b7a52' }}>{enrollMessage}</p>}

              <div className="el-enroll-info">
                <div>
                  <span>Level</span>
                  <strong>{course.level}</strong>
                </div>
                <div>
                  <span>Duration</span>
                  <strong>{course.duration}</strong>
                </div>
                <div>
                  <span>Passing Score</span>
                  <strong>{course.passingScore}%</strong>
                </div>
                <div>
                  <span>Certificate</span>
                  <strong>Included at 100%</strong>
                </div>
              </div>

              <div className="el-enroll-prereq">
                <span>Prerequisites</span>
                <p>{course.prerequisites || 'None required.'}</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetails;
