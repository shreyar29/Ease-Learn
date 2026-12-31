import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/admin/courses');
      setCourses(Array.isArray(data.courses) ? data.courses : []);
    } catch (err) {
      setError(err.message || 'Unable to load courses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.level.toLowerCase().includes(q)
    );
  }, [courses, search]);

  const handleTogglePublish = async (course) => {
    try {
      await apiRequest(`/admin/courses/${course._id}`, {
        method: 'PUT',
        body: JSON.stringify({ isPublished: !course.isPublished }),
      });
      setCourses((prev) =>
        prev.map((c) => (c._id === course._id ? { ...c, isPublished: !c.isPublished } : c))
      );
    } catch (err) {
      setError(err.message || 'Unable to update publish state.');
    }
  };

  const handleArchive = async (course) => {
    if (
      !window.confirm(
        `Archive "${course.title}"? Existing enrollments and earned certificates will remain intact.`
      )
    )
      return;
    try {
      await apiRequest(`/admin/courses/${course._id}`, { method: 'DELETE' });
      setCourses((prev) =>
        prev.map((c) =>
          c._id === course._id ? { ...c, isArchived: true, isPublished: false } : c
        )
      );
    } catch (err) {
      setError(err.message || 'Unable to archive course.');
    }
  };

  const handleRestore = async (course) => {
    try {
      await apiRequest(`/admin/courses/${course._id}/restore`, { method: 'PATCH' });
      setCourses((prev) =>
        prev.map((c) => (c._id === course._id ? { ...c, isArchived: false } : c))
      );
    } catch (err) {
      setError(err.message || 'Unable to restore course.');
    }
  };

  return (
    <AdminLayout
      title="Courses"
      subtitle={`Manage all ${courses.length} Computer Science courses.`}
      actions={
        <Link to="/admin/add-course" className="ad-btn ad-btn--primary">
          + Add Course
        </Link>
      }
    >
      {error && <div className="ad-alert" role="alert">{error}</div>}

      <section className="ad-card">
        <div className="ad-toolbar">
          <input
            type="search"
            className="ad-search"
            placeholder="Search courses by title, category, or level..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span style={{ fontSize: '0.84rem', color: '#52657e' }}>
            Showing {filtered.length} of {courses.length}
          </span>
        </div>

        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Level</th>
                  <th>Lessons</th>
                  <th>Enrolled</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((course) => (
                  <tr key={course._id}>
                    <td>
                      <strong>{course.title}</strong>
                      <div style={{ fontSize: '0.76rem', color: '#6b7f99' }}>
                        {course.category} · {course.instructor}
                      </div>
                    </td>
                    <td><span className="ad-badge">{course.level}</span></td>
                    <td>{course.lessonCount}</td>
                    <td>{course.enrolledCount}</td>
                    <td>
                      <span
                        className={`ad-badge ${
                          course.isArchived
                            ? 'ad-badge--muted'
                            : course.isPublished
                            ? 'ad-badge--ok'
                            : 'ad-badge--muted'
                        }`}
                      >
                        {course.isArchived
                          ? 'Archived'
                          : course.isPublished
                          ? 'Published'
                          : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div className="ad-actions-row">
                        <Link to={`/admin/edit-course/${course._id}`} className="ad-btn ad-btn--outline ad-btn--sm">
                          Edit
                        </Link>
                        {course.isArchived ? (
                          <button
                            type="button"
                            className="ad-btn ad-btn--outline ad-btn--sm"
                            onClick={() => handleRestore(course)}
                          >
                            Restore
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="ad-btn ad-btn--outline ad-btn--sm"
                              onClick={() => handleTogglePublish(course)}
                            >
                              {course.isPublished ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              className="ad-btn ad-btn--danger ad-btn--sm"
                              onClick={() => handleArchive(course)}
                            >
                              Archive
                            </button>
                          </>
                        )}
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

export default CourseList;
