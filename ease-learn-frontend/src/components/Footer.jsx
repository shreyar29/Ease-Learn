import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const sectionHref = (id) => (isLanding ? `#${id}` : `/#${id}`);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="el-site-footer">
      <div className="el-site-footer__glow" aria-hidden="true" />
      <div className="el-site-footer__accent-line" aria-hidden="true" />

      <div className="el-site-footer__inner">
        <div className="el-site-footer__top">
          {/* Brand Column */}
          <div className="el-site-footer__brand">
            <Link to="/" className="el-footer-brand" onClick={isLanding ? scrollToTop : undefined}>
              <span className="el-footer-brand__mark" aria-hidden="true">
                <img src={logo} alt="" />
              </span>
              <span className="el-footer-brand__copy">
                <span className="el-footer-brand__wordmark">
                  Ease<span>-Learn</span>
                </span>
                <span className="el-footer-brand__tag">Education · Tech</span>
              </span>
            </Link>

            <p className="el-site-footer__desc">
              Structured tracks, interactive checkpoint quizzes, and shareable certificates—built
              to turn curiosity into measurable mastery.
            </p>

            <div className="el-site-footer__pills" aria-label="Platform highlights">
              <span>Self-paced</span>
              <span>Quiz-backed</span>
              <span>Certificates</span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="el-site-footer__cols">
            <div className="el-site-footer__col">
              <h4>Learning Tracks</h4>
              <Link to="/courses/web-development-bootcamp">Web Development</Link>
              <Link to="/courses/data-structures-and-algorithms">Data Structures &amp; Algos</Link>
              <Link to="/courses/deep-learning-and-generative-ai">Deep Learning &amp; GenAI</Link>
              <Link to="/all-courses">All CS Courses</Link>
            </div>

            <div className="el-site-footer__col">
              <h4>Platform</h4>
              <a href={sectionHref('tracks')}>Featured Tracks</a>
              <a href={sectionHref('features')}>Why Ease-Learn</a>
              <a href={sectionHref('how-it-works')}>How It Works</a>
              <Link to="/dashboard">Learner Dashboard</Link>
            </div>

            <div className="el-site-footer__col">
              <h4>Account</h4>
              <Link to="/login">Log In</Link>
              <Link to="/signup">Create Free Account</Link>
              <Link to="/verify">Verify Certificate</Link>
              <Link to="/admin/login">Admin Portal</Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar */}
        <div className="el-site-footer__bottom">
          <p className="el-site-footer__copy">
            &copy; 2025 Ease-Learn. All rights reserved.
          </p>

          <span className="el-site-footer__note">
            Learn smarter. Build real skills.
          </span>

          <button
            type="button"
            className="el-back-top"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
