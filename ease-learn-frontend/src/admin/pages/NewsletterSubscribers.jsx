import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';

const NewsletterSubscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/newsletter')
      .then((res) => {
        if (active) setSubscribers(Array.isArray(res.subscribers) ? res.subscribers : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load subscribers.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRemove = async (id) => {
    setError('');
    try {
      await apiRequest(`/newsletter/${id}`, { method: 'DELETE' });
      setSubscribers((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.message || 'Unable to remove subscriber.');
    }
  };

  return (
    <AdminLayout
      title="Newsletter Subscribers"
      subtitle="Emails collected from the Ease-Learn landing page newsletter card."
    >
      {error && <div className="ad-alert" role="alert">{error}</div>}
      <section className="ad-card">
        {loading ? (
          <p>Loading subscribers...</p>
        ) : subscribers.length === 0 ? (
          <p style={{ color: '#6b7f99', margin: 0 }}>No newsletter subscribers yet.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Source</th>
                  <th>Subscribed On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((s) => (
                  <tr key={s._id}>
                    <td><strong>{s.email}</strong></td>
                    <td><span className="ad-badge">{s.source || 'landing-page'}</span></td>
                    <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        type="button"
                        className="ad-btn ad-btn--danger ad-btn--sm"
                        onClick={() => handleRemove(s._id)}
                      >
                        Remove
                      </button>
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

export default NewsletterSubscribers;
