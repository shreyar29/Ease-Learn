import React, { useMemo } from 'react';
import logo from '../assets/logo.png';
import '../pages/Certificates.css';

// Deterministic geometric matrix emblem derived from certificate code
const buildCodeMatrix = (code = 'EASELEARN') => {
  const size = 9;
  const cells = [];
  let hash = 2166136261;
  for (let i = 0; i < code.length; i += 1) {
    hash ^= code.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const isCorner = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isCorner(r, c)) {
        const outer =
          r === 0 || r === 2 || r === size - 1 || r === size - 3 ||
          c === 0 || c === 2 || c === size - 1 || c === size - 3;
        const center =
          (r === 1 && c === 1) ||
          (r === 1 && c === size - 2) ||
          (r === size - 2 && c === 1);
        if (outer || center) cells.push({ r, c });
        continue;
      }
      const mirrorC = c < size / 2 ? c : size - 1 - c;
      const seed = Math.imul(hash ^ (r * 31 + mirrorC * 17), 2246822519);
      if ((seed >>> 29) & 1) {
        cells.push({ r, c });
      }
    }
  }
  return cells;
};

const CornerOrnament = ({ position }) => (
  <svg
    className={`el-cert-corner el-cert-corner--${position}`}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 46V10C2 5.58 5.58 2 10 2H46" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M8 40V14C8 10.69 10.69 8 14 8H40"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    <circle cx="8" cy="8" r="2.2" fill="currentColor" />
  </svg>
);

const DiplomaCard = ({ certificate }) => {
  const matrixCells = useMemo(
    () => buildCodeMatrix(certificate?.certificateCode),
    [certificate?.certificateCode]
  );

  if (!certificate) return null;

  const issuedFormatted = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const courseLevel = certificate?.course?.level || 'Verified Track';
  const courseCategory =
    certificate?.courseCategory || certificate?.course?.category || 'Computer Science';

  return (
    <article className="el-diploma">
      <div className="el-diploma__mat">
        <div className="el-diploma__inner">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <div className="el-diploma__watermark" aria-hidden="true">
            <img src={logo} alt="" />
          </div>

          <header className="el-diploma__header">
            <div className="el-diploma__brand">
              <img src={logo} alt="Ease-Learn logo" />
              <div>
                <strong>Ease-Learn</strong>
                <span>Institute of Computer Science</span>
              </div>
            </div>
            <span className="el-diploma__track-pill">
              {courseCategory} · {courseLevel}
            </span>
          </header>

          <div className="el-diploma__body">
            <p className="el-diploma__eyebrow">Official Credential</p>
            <h1 className="el-diploma__heading">Certificate of Completion</h1>
            <div className="el-diploma__rule" aria-hidden="true" />

            <p className="el-diploma__lead">This is to proudly certify that</p>
            <h2 className="el-diploma__recipient">{certificate.recipientName}</h2>
            <p className="el-diploma__lead">
              has successfully satisfied all curriculum requirements and demonstrated proficiency in
              the graded assessment for
            </p>
            <h3 className="el-diploma__course">{certificate.courseTitle}</h3>
          </div>

          <div className="el-diploma__meta">
            <div>
              <span>Assessment Score</span>
              <strong>{certificate.quizScore}% Mastery</strong>
            </div>
            <div>
              <span>Date Issued</span>
              <strong>{issuedFormatted}</strong>
            </div>
            <div>
              <span>Credential ID</span>
              <code>{certificate.certificateCode}</code>
            </div>
          </div>

          <footer className="el-diploma__footer">
            <div className="el-diploma__sig">
              <span className="el-diploma__sig-script">
                {certificate.instructor || 'Ease-Learn Faculty'}
              </span>
              <span className="el-diploma__sig-line" />
              <small>Lead Instructor</small>
            </div>

            <div className="el-diploma__seal" aria-label="Verified Academic Seal">
              <div className="el-diploma__seal-ring">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
                <strong>VERIFIED</strong>
                <span>Ease-Learn</span>
              </div>
            </div>

            <div className="el-diploma__verify-box">
              <svg
                className="el-diploma__matrix"
                viewBox="0 0 9 9"
                role="img"
                aria-label={`Verification emblem for ${certificate.certificateCode}`}
              >
                <rect width="9" height="9" fill="#ffffff" />
                {matrixCells.map((cell) => (
                  <rect
                    key={`${cell.r}-${cell.c}`}
                    x={cell.c}
                    y={cell.r}
                    width="1"
                    height="1"
                    fill="#0b1f3a"
                  />
                ))}
              </svg>
              <div className="el-diploma__verify-text">
                <strong>Verify Authenticity</strong>
                <small>/verify/{certificate.certificateCode}</small>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
};

export default DiplomaCard;
