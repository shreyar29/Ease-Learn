import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import owlMascot from '../assets/auth-mascot.png';

const NotFound = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f9ff', fontFamily: "'Inter', sans-serif", color: '#0b1f3a' }}>
      <Navbar />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '56px 24px' }}>
        <img
          src={owlMascot}
          alt=""
          style={{ width: 170, height: 'auto', marginBottom: 16, filter: 'drop-shadow(0 14px 22px rgba(11,31,58,0.14))' }}
        />
        <span style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0066cc', marginBottom: 8 }}>
          Error 404
        </span>
        <h1 style={{ margin: '0 0 10px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 800 }}>
          This page wandered off the syllabus.
        </h1>
        <p style={{ margin: '0 0 24px', maxWidth: 460, color: '#52657e', fontSize: '1rem', lineHeight: 1.6 }}>
          The link you followed may be outdated or mistyped. Head back home or explore our live Computer Science courses.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <Link
            to="/"
            style={{ display: 'inline-flex', alignItems: 'center', height: 44, padding: '0 22px', borderRadius: 11, background: 'linear-gradient(135deg, #0066cc, #008ce0)', color: '#fff', fontWeight: 700, textDecoration: 'none' }}
          >
            Back to Home
          </Link>
          <Link
            to="/all-courses"
            style={{ display: 'inline-flex', alignItems: 'center', height: 44, padding: '0 22px', borderRadius: 11, background: '#ffffff', border: '1px solid #cfe0f2', color: '#0b1f3a', fontWeight: 700, textDecoration: 'none' }}
          >
            Browse CS Courses
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
