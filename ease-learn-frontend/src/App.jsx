import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import UserProtectedRoute from './components/UserProtectedRoute';

import LandingPage from './pages/LandingPage';
import AuthForm from './pages/AuthForm';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import AllCourses from './pages/AllCourses';
import CourseDetails from './pages/CourseDetails';
import CoursePlayer from './pages/CoursePlayer';
import CertificatesPage from './pages/CertificatesPage';
import CertificateView from './pages/CertificateView';
import VerifyCertificate from './pages/VerifyCertificate';
import NotFound from './pages/NotFound';

// Admin imports
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AddCourse from './admin/pages/AddCourse';
import EditCourse from './admin/pages/EditCourse';
import CourseList from './admin/pages/CourseList';
import EnrolledUsers from './admin/pages/EnrolledUsers';
import Certificates from './admin/pages/Certificates';
import NewsletterSubscribers from './admin/pages/NewsletterSubscribers';
import ProtectedRoute from './admin/components/ProtectedRoute';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing" element={<Navigate to="/" replace />} />
            <Route path="/all-courses" element={<AllCourses />} />
            <Route path="/courses" element={<AllCourses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/verify" element={<VerifyCertificate />} />
            <Route path="/verify/:code" element={<VerifyCertificate />} />

            {/* User Auth & Password Recovery Routes */}
            <Route path="/login" element={<AuthForm defaultMode="login" />} />
            <Route path="/signup" element={<AuthForm defaultMode="signup" />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ForgotPassword />} />

            {/* Protected Learner Routes */}
            <Route path="/home" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={
                <UserProtectedRoute>
                  <Dashboard />
                </UserProtectedRoute>
              }
            />
            <Route
              path="/my-courses"
              element={
                <UserProtectedRoute>
                  <Dashboard />
                </UserProtectedRoute>
              }
            />
            <Route
              path="/learn/:courseId"
              element={
                <UserProtectedRoute>
                  <CoursePlayer />
                </UserProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <UserProtectedRoute>
                  <Profile />
                </UserProtectedRoute>
              }
            />
            <Route
              path="/certificates"
              element={
                <UserProtectedRoute>
                  <CertificatesPage />
                </UserProtectedRoute>
              }
            />
            <Route
              path="/certificates/:id"
              element={
                <UserProtectedRoute>
                  <CertificateView />
                </UserProtectedRoute>
              }
            />

            {/* Admin Auth & Protected Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/add-course"
              element={
                <ProtectedRoute>
                  <AddCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/edit-course/:id"
              element={
                <ProtectedRoute>
                  <EditCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/courses"
              element={
                <ProtectedRoute>
                  <CourseList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/enrolled-users"
              element={
                <ProtectedRoute>
                  <EnrolledUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/certificates"
              element={
                <ProtectedRoute>
                  <Certificates />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/newsletter"
              element={
                <ProtectedRoute>
                  <NewsletterSubscribers />
                </ProtectedRoute>
              }
            />

            {/* Branded 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
