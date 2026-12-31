import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/admin/certificates')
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

  const handleRevoke = async (cert) => {
    if (!window.confirm(`Revoke certificate ${cert.certificateCode}?`)) return;
    setError('');
    try {
      await apiRequest(`/admin/certificates/${cert._id}`, { method: 'DELETE' });
      setCertificates((prev) => prev.filter((c) => c._id !== cert._id));
    } catch (err) {
      setError(err.message || 'Unable to revoke certificate.');
    }
  };

  return (
    <AdminLayout
      title="Certificates"
      subtitle="Review and verify issued completion certificates."
    >
      {error && <div className="ad-alert" role="alert">{error}</div>}
      <section className="ad-card">
        {loading ? (
          <p>Loading certificates...</p>
        ) : certificates.length === 0 ? (
          <p style={{ color: '#6b7f99', margin: 0 }}>No certificates have been issued yet.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Recipient</th>
                  <th>Course</th>
                  <th>Score</th>
                  <th>Code</th>
                  <th>Issued</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {certificates.map((cert) => (
                  <tr key={cert._id}>
                    <td><strong>{cert.recipientName}</strong></td>
                    <td>{cert.courseTitle}</td>
                    <td>{cert.quizScore}%</td>
                    <td><code>{cert.certificateCode}</code></td>
                    <td>{new Date(cert.issuedAt).toLocaleDateString()}</td>
                    <td>
                      <div className="ad-actions-row">
                        <Link to={`/certificates/${cert._id}`} className="ad-btn ad-btn--outline ad-btn--sm">
                          View
                        </Link>
                        <button
                          type="button"
                          className="ad-btn ad-btn--danger ad-btn--sm"
                          onClick={() => handleRevoke(cert)}
                        >
                          Revoke
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminLayout>
  );
};

export default Certificates;
