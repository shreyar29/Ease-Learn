import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';
import CourseForm from '../components/CourseForm';

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest(`/admin/courses/${id}`)
      .then((res) => {
        if (active) setCourse(res.course);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load course.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleSave = async (payload) => {
    setError('');
    setSaving(true);
    try {
      await apiRequest(`/admin/courses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      navigate('/admin/courses');
    } catch (err) {
      setError(err.message || 'Unable to update course.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Edit Course"
      subtitle={course ? course.title : 'Update course metadata, lessons, and quiz questions.'}
    >
      {loading && <div className="ad-card">Loading course editor...</div>}
      {!loading && error && !course && <div className="ad-alert" role="alert">{error}</div>}
      {!loading && course && (
        <CourseForm
          initialCourse={course}
          onSubmit={handleSave}
          submitting={saving}
          error={error}
          submitLabel="Save Changes"
        />
      )}
    </AdminLayout>
  );
};

export default EditCourse;
