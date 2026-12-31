import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Certificates.css';

const VerifyCertificate = () => {
  const { code: routeCode } = useParams();
  const navigate = useNavigate();

  const [inputCode, setInputCode] = useState(routeCode || '');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const verifyCode = useCallback(async (rawCode) => {
    const cleaned = String(rawCode || '').trim().toUpperCase();
    if (!cleaned) {
      setError('Please enter a certificate verification code.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await apiRequest(`/certificates/verify/${encodeURIComponent(cleaned)}`);
      setResult(res.certificate);
    } catch (err) {
      setError(err.message || 'Certificate not found or invalid code.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (routeCode) {
      setInputCode(routeCode);
      verifyCode(routeCode);
    }
  }, [routeCode, verifyCode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = inputCode.trim().toUpperCase();
    if (!cleaned) {
      setError('Please enter a certificate verification code.');
      return;
    }
    navigate(`/verify/${encodeURIComponent(cleaned)}`, { replace: true });
    verifyCode(cleaned);
  };

  return (
    <div className="el-certs-page">
      <Navbar />

      <section className="el-certs-hero">
        <div className="el-certs-container">
          <span className="el-certs-eyebrow">Public Verification</span>
          <h1>Verify an Ease-Learn Certificate</h1>
          <p>Enter a unique certificate code (e.g. EL-2025-XXXXXXXX) to confirm its authenticity.</p>
        </div>
      </section>

      <main className="el-certs-main">
        <div className="el-certs-container el-verify-wrap">
          <form className="el-verify-card" onSubmit={handleSubmit}>
            <label htmlFor="verify-code">Verification Code</label>
            <div className="el-verify-row">
              <input
                id="verify-code"
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                placeholder="EL-2025-A1B2C3D4"
              />
              <button type="submit" className="el-c-btn el-c-btn--primary" disabled={loading}>
                {loading ? 'Checking...' : 'Verify'}
              </button>
            </div>
          </form>

          {error && (
            <div className="el-verify-status el-verify-status--invalid" role="alert">
              <strong>Not Verified</strong>
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="el-verify-status el-verify-status--valid" role="status">
              <span className="el-verify-badge">Verified Authentic</span>
              <h2>{result.courseTitle}</h2>
              <div className="el-verify-grid">
                <div>
                  <span>Recipient</span>
                  <strong>{result.recipientName}</strong>
                </div>
                <div>
                  <span>Quiz Score</span>
                  <strong>{result.quizScore}%</strong>
                </div>
                <div>
                  <span>Issued On</span>
                  <strong>{new Date(result.issuedAt).toLocaleDateString()}</strong>
                </div>
                <div>
                  <span>Certificate ID</span>
                  <code>{result.certificateCode}</code>
                </div>
              </div>
              <Link to="/all-courses" className="el-c-btn el-c-btn--outline">
                Explore CS Courses
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VerifyCertificate;
