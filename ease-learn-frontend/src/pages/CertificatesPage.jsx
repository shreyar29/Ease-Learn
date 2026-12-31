import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import logo from '../assets/logo.png';
import './Certificates.css';

const CertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/certificates')
      .then((res) => {
        if (active) setCertificates(Array.isArray(res.certificates) ? res.certificates : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load certificates.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const copyValue = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1800);
    } catch (_err) {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="el-certs-page">
      <Navbar />

      <section className="el-certs-hero">
        <div className="el-certs-container el-certs-hero__inner">
          <div>
            <span className="el-certs-eyebrow">Official Credentials</span>
            <h1>My Certificates</h1>
            <p>
              Diploma-grade, publicly verifiable Ease-Learn credentials awarded automatically when
              you complete all lessons and pass each course’s 5-question assessment.
            </p>
          </div>
          <Link to="/verify" className="el-certs-hero-link">
            Verify a credential ID →
          </Link>
        </div>
      </section>

      <main className="el-certs-main">
        <div className="el-certs-container">
          {loading && <div className="el-certs-empty">Loading your credentials...</div>}
          {!loading && error && (
            <div className="el-certs-empty" role="alert">
              <h3>Could not load certificates</h3>
              <p>{error}</p>
            </div>
          )}
          {!loading && !error && certificates.length === 0 && (
            <div className="el-certs-empty">
              <h3>No certificates earned yet</h3>
              <p>Complete any Computer Science course and pass its quiz to unlock your first diploma.</p>
              <Link to="/all-courses" className="el-c-btn el-c-btn--primary">
                Browse CS Courses
              </Link>
            </div>
          )}
          {!loading && !error && certificates.length > 0 && (
            <div className="el-certs-grid">
              {certificates.map((cert) => {
                const verifyUrl = `${window.location.origin}/verify/${cert.certificateCode}`;
                return (
                  <article key={cert._id} className="el-mini-diploma">
                    <Link to={`/certificates/${cert._id}`} className="el-mini-diploma__preview">
                      <div className="el-mini-diploma__sheet">
                        <div className="el-mini-diploma__brand-row">
                          <img src={logo} alt="" />
                          <span>Ease-Learn</span>
                          <span className="el-mini-diploma__score">{cert.quizScore}%</span>
                        </div>
                        <p className="el-mini-diploma__label">Certificate of Completion</p>
                        <strong className="el-mini-diploma__name">{cert.recipientName}</strong>
                        <span className="el-mini-diploma__title">{cert.courseTitle}</span>
                      </div>
                    </Link>

                    <div className="el-mini-diploma__body">
                      <div className="el-mini-diploma__meta-row">
                        <span className="el-cert-card__cat">
                          {cert.courseCategory || cert.course?.category || 'Computer Science'}
                        </span>
                        <span className="el-mini-diploma__date">
                          {new Date(cert.issuedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <div className="el-cert-card__code-row">
                        <code>{cert.certificateCode}</code>
                        <div className="el-mini-diploma__copy-group">
                          <button
                            type="button"
                            className="el-copy-btn"
                            onClick={() => copyValue(cert.certificateCode, `${cert._id}-id`)}
                          >
                            {copiedKey === `${cert._id}-id` ? 'Copied!' : 'Copy ID'}
                          </button>
                          <button
                            type="button"
                            className="el-copy-btn"
                            onClick={() => copyValue(verifyUrl, `${cert._id}-url`)}
                          >
                            {copiedKey === `${cert._id}-url` ? 'Copied!' : 'Copy URL'}
                          </button>
                        </div>
                      </div>

                      <div className="el-cert-card__actions">
                        <Link to={`/certificates/${cert._id}`} className="el-c-btn el-c-btn--primary">
                          View &amp; Print Diploma
                        </Link>
                        <Link
                          to={`/verify/${cert.certificateCode}`}
                          className="el-c-btn el-c-btn--outline"
                        >
                          Verify
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CertificatesPage;
