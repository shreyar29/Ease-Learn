import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DiplomaCard from '../components/DiplomaCard';
import './Certificates.css';

const CertificateView = () => {
  const { id } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedType, setCopiedType] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest(`/certificates/${id}`)
      .then((res) => {
        if (active) setCertificate(res.certificate);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Certificate could not be loaded.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const verifyUrl = certificate
    ? `${window.location.origin}/verify/${certificate.certificateCode}`
    : '';

  const copyText = async (value, kind) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(kind);
      window.setTimeout(() => setCopiedType(''), 2000);
    } catch (_err) {
      // Ignore clipboard API failure
    }
  };

  return (
    <div className="el-certs-page">
      <div className="el-no-print">
        <Navbar />
      </div>

      <main className="el-certs-main el-cert-view-main">
        <div className="el-certs-container el-cert-view-wrap">
          {loading && <div className="el-certs-empty">Loading official certificate...</div>}
          {!loading && error && (
            <div className="el-certs-empty" role="alert">
              <h3>Certificate unavailable</h3>
              <p>{error}</p>
              <Link to="/certificates" className="el-c-btn el-c-btn--primary">
                Back to Certificates
              </Link>
            </div>
          )}

          {!loading && certificate && (
            <>
              <div className="el-cert-view-bar el-no-print">
                <Link to="/certificates" className="el-cert-back">
                  ← Back to My Certificates
                </Link>
                <div className="el-cert-view-actions">
                  <button
                    type="button"
                    className="el-c-btn el-c-btn--outline"
                    onClick={() => copyText(certificate.certificateCode, 'id')}
                  >
                    {copiedType === 'id' ? 'ID Copied!' : 'Copy ID'}
                  </button>
                  <button
                    type="button"
                    className="el-c-btn el-c-btn--outline"
                    onClick={() => copyText(verifyUrl, 'url')}
                  >
                    {copiedType === 'url' ? 'URL Copied!' : 'Copy Verification URL'}
                  </button>
                  <button
                    type="button"
                    className="el-c-btn el-c-btn--primary"
                    onClick={() => window.print()}
                  >
                    Print / Save as PDF
                  </button>
                </div>
              </div>

              <DiplomaCard certificate={certificate} />

              <p className="el-cert-verify-note el-no-print">
                Public verification URL:{' '}
                <Link to={`/verify/${certificate.certificateCode}`}>{verifyUrl}</Link>
              </p>
            </>
          )}
        </div>
      </main>

      <div className="el-no-print">
        <Footer />
      </div>
    </div>
  );
};

export default CertificateView;
