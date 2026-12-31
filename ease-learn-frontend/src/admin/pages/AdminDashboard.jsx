import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/admin/dashboard')
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load dashboard stats.');
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = data?.stats;

  return (
    <AdminLayout
      title="Overview"
      subtitle="Live platform activity across users, CS courses, enrollments, and certificates."
      actions={
        <Link to="/admin/add-course" className="ad-btn ad-btn--primary">
          + New Course
        </Link>
      }
    >
      {error && <div className="ad-alert" role="alert">{error}</div>}

      <section className="ad-kpi-grid" aria-label="Platform metrics">
        <div className="ad-kpi-card">
          <span>Total Users</span>
          <strong>{stats ? stats.totalUsers : '—'}</strong>
        </div>
        <div className="ad-kpi-card">
          <span>CS Courses</span>
          <strong>{stats ? stats.totalCourses : '—'}</strong>
        </div>
        <div className="ad-kpi-card">
          <span>Enrollments</span>
          <strong>{stats ? stats.totalEnrollments : '—'}</strong>
        </div>
        <div className="ad-kpi-card">
          <span>Completion Rate</span>
          <strong>{stats ? `${stats.completionRate}%` : '—'}</strong>
        </div>
        <div className="ad-kpi-card">
          <span>Certificates Issued</span>
          <strong>{stats ? stats.totalCertificates : '—'}</strong>
        </div>
        <div className="ad-kpi-card">
          <span>Newsletter Subscribers</span>
          <strong>{stats ? stats.totalSubscribers : '—'}</strong>
        </div>
      </section>

      <div className="ad-grid-2">
        <section className="ad-card">
          <h2>Recent Enrollments</h2>
          {data?.recentEnrollments?.length ? (
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead>
                  <tr>
                    <th>Learner</th>
                    <th>Course</th>
                    <th>Progress</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentEnrollments.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <strong>{item.userName}</strong>
                      </td>
                      <td>{item.courseTitle}</td>
                      <td>{item.progressPercent}%</td>
                      <td>
                        <span className={`ad-badge ${item.isCompleted ? 'ad-badge--ok' : ''}`}>
                          {item.isCompleted ? 'Completed' : 'In Progress'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#6b7f99', margin: 0 }}>No enrollments recorded yet.</p>
          )}
        </section>

        <section className="ad-card">
          <h2>Recent Signups</h2>
          {data?.recentUsers?.length ? (
            <ul className="ad-list">
              {data.recentUsers.map((u) => (
                <li key={u._id}>
                  <div>
                    <strong>{u.name}</strong>
                    <small>{u.email}</small>
                  </div>
                  <span className={`ad-badge ${u.role === 'admin' ? 'ad-badge--admin' : ''}`}>
                    {u.role}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: '#6b7f99', margin: 0 }}>No users yet.</p>
          )}
        </section>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
