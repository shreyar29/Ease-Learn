import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthForm from './pages/AuthForm';
import ForgotPassword from './pages/ForgotPassword';
import VerifyCertificate from './pages/VerifyCertificate';
import DiplomaCard from './components/DiplomaCard';
import NotFound from './pages/NotFound';

beforeEach(() => {
  global.fetch = vi.fn((url) => {
    const u = String(url);
    if (u.includes('/auth/me')) {
      return Promise.resolve({
        ok: false,
        status: 401,
        headers: { get: () => 'application/json' },
        json: () => Promise.resolve({ message: 'Not authenticated' }),
      });
    }
    if (u.includes('/certificates/verify/EL-2025-TESTCODE')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        headers: { get: () => 'application/json' },
        json: () =>
          Promise.resolve({
            valid: true,
            certificate: {
              courseTitle: 'Web Development Bootcamp',
              recipientName: 'Ada Lovelace',
              quizScore: 100,
              issuedAt: '2025-05-01T00:00:00.000Z',
              certificateCode: 'EL-2025-TESTCODE',
            },
          }),
      });
    }
    return Promise.resolve({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: () => Promise.resolve({ courses: [], categories: ['All'] }),
    });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('renders Ease-Learn hero headline and primary CTA', async () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    </AuthProvider>
  );

  expect(
    await screen.findByRole('heading', { level: 1, name: /Learn smarter\./i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Start Learning Free/i })).toBeInTheDocument();
  expect(await screen.findByText(/No published courses available yet/i)).toBeInTheDocument();
});

test('renders branded 404 page', async () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    </AuthProvider>
  );

  expect(await screen.findByText(/Error 404/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Back to Home/i })).toBeInTheDocument();
});

test('AuthForm shows Forgot password link in login mode and switches to signup', async () => {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/login']}>
        <AuthForm defaultMode="login" />
      </MemoryRouter>
    </AuthProvider>
  );

  expect(await screen.findByRole('link', { name: /Forgot password\?/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: /Sign Up/i }));
  expect(await screen.findByLabelText(/^Confirm password$/i)).toBeInTheDocument();
});

test('ForgotPassword renders request form cleanly', async () => {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/forgot-password']}>
        <Routes>
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

  expect(await screen.findByRole('heading', { name: /Forgot your password\?/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Send Reset Link/i })).toBeInTheDocument();
});

test('VerifyCertificate displays verified diploma details', async () => {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/verify/EL-2025-TESTCODE']}>
        <Routes>
          <Route path="/verify/:code" element={<VerifyCertificate />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

  expect(await screen.findByText(/Verified Authentic/i)).toBeInTheDocument();
  expect(screen.getByText(/Ada Lovelace/i)).toBeInTheDocument();
  expect(screen.getByText(/Web Development Bootcamp/i)).toBeInTheDocument();
});

test('DiplomaCard renders recipient, mastery score, and verification emblem', () => {
  render(
    <DiplomaCard
      certificate={{
        recipientName: 'Grace Hopper',
        courseTitle: 'Operating Systems & Concurrency',
        courseCategory: 'Systems',
        instructor: 'Ease-Learn Faculty',
        quizScore: 100,
        issuedAt: '2025-06-15T00:00:00.000Z',
        certificateCode: 'EL-2025-ABCD1234',
      }}
    />
  );

  expect(screen.getByText('Grace Hopper')).toBeInTheDocument();
  expect(screen.getByText('Operating Systems & Concurrency')).toBeInTheDocument();
  expect(screen.getByText('100% Mastery')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Verification emblem for EL-2025-ABCD1234/i })).toBeInTheDocument();
});
