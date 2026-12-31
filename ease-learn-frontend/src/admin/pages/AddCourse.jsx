import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../api/client';
import AdminLayout from '../components/AdminLayout';
import CourseForm from '../components/CourseForm';

const AddCourse = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (payload) => {
    setError('');
    setSubmitting(true);
    try {
      await apiRequest('/admin/courses', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      navigate('/admin/courses');
    } catch (err) {
      setError(err.message || 'Unable to create course.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="Add Course"
      subtitle="Create a new Computer Science course with structured lessons and quiz questions."
    >
      <CourseForm
        onSubmit={handleCreate}
        submitting={submitting}
        error={error}
        submitLabel="Create Course"
      />
    </AdminLayout>
  );
};

export default AddCourse;
