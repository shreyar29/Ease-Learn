import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../components/AdminLayout';

const EnrolledUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/admin/users')
      .then((res) => {
        if (active) setUsers(Array.isArray(res.users) ? res.users : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load users.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleToggleRole = async (target) => {
    const nextRole = target.role === 'admin' ? 'user' : 'admin';
    setError('');
    try {
      await apiRequest(`/admin/users/${target.id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role: nextRole }),
      });
      setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, role: nextRole } : u)));
    } catch (err) {
      setError(err.message || 'Unable to update role.');
    }
  };

  return (
    <AdminLayout
      title="Users & Enrollments"
      subtitle="View registered learners, course progress, and manage admin privileges."
    >
      {error && <div className="ad-alert" role="alert">{error}</div>}
      <section className="ad-card">
        {loading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users registered yet.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Enrolled</th>
                  <th>Completed</th>
                  <th>Certificates</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      <div style={{ fontSize: '0.76rem', color: '#6b7f99' }}>{u.email}</div>
                    </td>
                    <td>
                      <span className={`ad-badge ${u.role === 'admin' ? 'ad-badge--admin' : ''}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>{u.enrolledCount}</td>
                    <td>{u.completedCount}</td>
                    <td>{u.certificateCount}</td>
                    <td>
                      <button
                        type="button"
                        className="ad-btn ad-btn--outline ad-btn--sm"
                        disabled={String(u.id) === String(currentUser?.id)}
                        onClick={() => handleToggleRole(u)}
                      >
                        {u.role === 'admin' ? 'Make User' : 'Make Admin'}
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

export default EnrolledUsers;
