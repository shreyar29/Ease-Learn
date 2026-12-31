import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ACCENTS = ['cobalt', 'cyan', 'indigo', 'emerald', 'navy'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];
const ICONS = [
  'code',
  'globe',
  'database',
  'terminal',
  'cpu',
  'layers',
  'chart',
  'cloud',
  'phone',
  'spark',
  'shield',
  'network',
];

const emptyCheck = () => ({
  question: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  explanation: '',
});
const emptyLesson = () => ({
  title: '',
  duration: '15 min',
  content: '',
  videoUrl: '',
  check: emptyCheck(),
});
const emptyQuiz = () => ({
  question: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  explanation: '',
});

const CourseForm = ({ initialCourse, onSubmit, submitting, error, submitLabel }) => {
  const [form, setForm] = useState(() => ({
    title: initialCourse?.title || '',
    summary: initialCourse?.summary || '',
    description: initialCourse?.description || '',
    category: initialCourse?.category || 'Core CS & Programming',
    level: initialCourse?.level || 'Beginner',
    duration: initialCourse?.duration || '6 weeks',
    weeks: initialCourse?.weeks || 6,
    instructor: initialCourse?.instructor || 'Ease-Learn Faculty',
    accent: initialCourse?.accent || 'cobalt',
    iconKey: initialCourse?.iconKey || 'code',
    passingScore: initialCourse?.passingScore ?? 70,
    isPublished: initialCourse?.isPublished !== false,
    skillsText: Array.isArray(initialCourse?.skills) ? initialCourse.skills.join(', ') : '',
    outcomesText: Array.isArray(initialCourse?.outcomes) ? initialCourse.outcomes.join('\n') : '',
    prerequisites: initialCourse?.prerequisites || 'None required.',
    lessons:
      Array.isArray(initialCourse?.lessons) && initialCourse.lessons.length > 0
        ? initialCourse.lessons.map((l) => ({
            ...l,
            check: l.check?.question
              ? {
                  question: l.check.question || '',
                  options:
                    Array.isArray(l.check.options) && l.check.options.length >= 2
                      ? [...l.check.options, '', '', '', ''].slice(0, 4)
                      : ['', '', '', ''],
                  correctIndex: Number(l.check.correctIndex) || 0,
                  explanation: l.check.explanation || '',
                }
              : emptyCheck(),
          }))
        : [emptyLesson()],
    quiz:
      Array.isArray(initialCourse?.quiz) && initialCourse.quiz.length > 0
        ? initialCourse.quiz.map((q) => ({
            ...q,
            options: [...(q.options || ['', '', '', ''])],
          }))
        : [],
  }));

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const updateLesson = (idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l, i) => (i === idx ? { ...l, [key]: value } : l)),
    }));
  };

  const updateLessonCheck = (idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l, i) =>
        i === idx ? { ...l, check: { ...(l.check || emptyCheck()), [key]: value } } : l
      ),
    }));
  };

  const updateLessonCheckOption = (idx, oIdx, value) => {
    setForm((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l, i) => {
        if (i !== idx) return l;
        const chk = l.check || emptyCheck();
        return {
          ...l,
          check: {
            ...chk,
            options: chk.options.map((opt, j) => (j === oIdx ? value : opt)),
          },
        };
      }),
    }));
  };

  const addLesson = () => setForm((prev) => ({ ...prev, lessons: [...prev.lessons, emptyLesson()] }));
  const removeLesson = (idx) =>
    setForm((prev) => ({ ...prev, lessons: prev.lessons.filter((_, i) => i !== idx) }));

  const updateQuiz = (idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      quiz: prev.quiz.map((q, i) => (i === idx ? { ...q, [key]: value } : q)),
    }));
  };

  const updateQuizOption = (qIdx, oIdx, value) => {
    setForm((prev) => ({
      ...prev,
      quiz: prev.quiz.map((q, i) =>
        i === qIdx ? { ...q, options: q.options.map((opt, j) => (j === oIdx ? value : opt)) } : q
      ),
    }));
  };

  const addQuiz = () => setForm((prev) => ({ ...prev, quiz: [...prev.quiz, emptyQuiz()] }));
  const removeQuiz = (idx) =>
    setForm((prev) => ({ ...prev, quiz: prev.quiz.filter((_, i) => i !== idx) }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: form.title.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      level: form.level,
      duration: form.duration.trim(),
      weeks: Number(form.weeks) || 6,
      instructor: form.instructor.trim(),
      accent: form.accent,
      iconKey: form.iconKey,
      passingScore: Number(form.passingScore) || 70,
      isPublished: Boolean(form.isPublished),
      prerequisites: form.prerequisites.trim(),
      skills: form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      outcomes: form.outcomesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      lessons: form.lessons
        .filter((l) => l.title.trim() && l.content.trim())
        .map((l) => {
          const chk = l.check;
          const opts = Array.isArray(chk?.options)
            ? chk.options.map((o) => o.trim()).filter(Boolean)
            : [];
          const hasValidCheck = chk?.question?.trim() && opts.length >= 2;
          return {
            ...l,
            check: hasValidCheck
              ? {
                  question: chk.question.trim(),
                  options: opts,
                  correctIndex: Math.min(opts.length - 1, Math.max(0, Number(chk.correctIndex) || 0)),
                  explanation: (chk.explanation || '').trim(),
                }
              : undefined,
          };
        }),
      quiz: form.quiz
        .map((q) => ({
          ...q,
          question: q.question.trim(),
          options: q.options.map((o) => o.trim()).filter(Boolean),
          correctIndex: Number(q.correctIndex) || 0,
        }))
        .filter((q) => q.question && q.options.length >= 2),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="ad-alert" role="alert">{error}</div>}

      <section className="ad-card">
        <h2>Course Details</h2>
        <div className="ad-form-grid">
          <div className="ad-field ad-field--full">
            <label htmlFor="cf-title">Title</label>
            <input id="cf-title" value={form.title} onChange={(e) => updateField('title', e.target.value)} required />
          </div>

          <div className="ad-field ad-field--full">
            <label htmlFor="cf-summary">Short Summary</label>
            <input id="cf-summary" value={form.summary} onChange={(e) => updateField('summary', e.target.value)} required />
          </div>

          <div className="ad-field ad-field--full">
            <label htmlFor="cf-desc">Full Description</label>
            <textarea id="cf-desc" rows={3} value={form.description} onChange={(e) => updateField('description', e.target.value)} required />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-cat">Category</label>
            <input id="cf-cat" value={form.category} onChange={(e) => updateField('category', e.target.value)} required />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-level">Level</label>
            <select id="cf-level" value={form.level} onChange={(e) => updateField('level', e.target.value)}>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>

          <div className="ad-field">
            <label htmlFor="cf-duration">Duration Label</label>
            <input id="cf-duration" value={form.duration} onChange={(e) => updateField('duration', e.target.value)} placeholder="8 weeks" />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-weeks">Weeks (Numeric)</label>
            <input id="cf-weeks" type="number" min="1" max="52" value={form.weeks} onChange={(e) => updateField('weeks', e.target.value)} />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-inst">Instructor</label>
            <input id="cf-inst" value={form.instructor} onChange={(e) => updateField('instructor', e.target.value)} />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-pass">Quiz Passing Score (%)</label>
            <input id="cf-pass" type="number" min="0" max="100" value={form.passingScore} onChange={(e) => updateField('passingScore', e.target.value)} />
          </div>

          <div className="ad-field">
            <label htmlFor="cf-accent">Banner Accent</label>
            <select id="cf-accent" value={form.accent} onChange={(e) => updateField('accent', e.target.value)}>
              {ACCENTS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div className="ad-field">
            <label htmlFor="cf-icon">Icon</label>
            <select id="cf-icon" value={form.iconKey} onChange={(e) => updateField('iconKey', e.target.value)}>
              {ICONS.map((ic) => (
                <option key={ic} value={ic}>{ic}</option>
              ))}
            </select>
          </div>

          <div className="ad-field ad-field--full">
            <label htmlFor="cf-skills">Skills (comma-separated)</label>
            <input id="cf-skills" value={form.skillsText} onChange={(e) => updateField('skillsText', e.target.value)} placeholder="Python, Pandas, NumPy" />
          </div>

          <div className="ad-field ad-field--full">
            <label htmlFor="cf-prereq">Prerequisites</label>
            <input id="cf-prereq" value={form.prerequisites} onChange={(e) => updateField('prerequisites', e.target.value)} />
          </div>

          <div className="ad-field ad-field--full">
            <label htmlFor="cf-outcomes">Learning Outcomes (one per line)</label>
            <textarea id="cf-outcomes" rows={3} value={form.outcomesText} onChange={(e) => updateField('outcomesText', e.target.value)} />
          </div>

          <div className="ad-field ad-field--full" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <input
              id="cf-pub"
              type="checkbox"
              style={{ width: 18, height: 18 }}
              checked={form.isPublished}
              onChange={(e) => updateField('isPublished', e.target.checked)}
            />
            <label htmlFor="cf-pub" style={{ margin: 0 }}>Published (visible in catalog)</label>
          </div>
        </div>
      </section>

      {/* Lessons Builder */}
      <section className="ad-card">
        <div className="ad-toolbar">
          <h2 style={{ margin: 0 }}>Lessons ({form.lessons.length})</h2>
          <button type="button" className="ad-btn ad-btn--outline ad-btn--sm" onClick={addLesson}>
            + Add Lesson
          </button>
        </div>

        {form.lessons.map((lesson, idx) => (
          <div key={idx} className="ad-subcard">
            <div className="ad-subcard__head">
              <span>Lesson {idx + 1}</span>
              <button type="button" className="ad-btn ad-btn--danger ad-btn--sm" onClick={() => removeLesson(idx)}>
                Remove
              </button>
            </div>
            <div className="ad-form-grid">
              <div className="ad-field">
                <label>Title</label>
                <input value={lesson.title} onChange={(e) => updateLesson(idx, 'title', e.target.value)} placeholder="Lesson title" />
              </div>
              <div className="ad-field">
                <label>Duration</label>
                <input value={lesson.duration} onChange={(e) => updateLesson(idx, 'duration', e.target.value)} placeholder="15 min" />
              </div>
              <div className="ad-field ad-field--full">
                <label>Video URL (optional)</label>
                <input value={lesson.videoUrl || ''} onChange={(e) => updateLesson(idx, 'videoUrl', e.target.value)} placeholder="https://..." />
              </div>
              <div className="ad-field ad-field--full">
                <label>Content (supports ## headings, - lists, ``` code blocks, &gt; callouts)</label>
                <textarea rows={5} value={lesson.content} onChange={(e) => updateLesson(idx, 'content', e.target.value)} placeholder="Write lesson content..." />
              </div>

              <div className="ad-field ad-field--full" style={{ paddingTop: 10, borderTop: '1px solid #e4edf7' }}>
                <label>Lesson Knowledge Check Question (optional inline self-check)</label>
                <input
                  value={lesson.check?.question || ''}
                  onChange={(e) => updateLessonCheck(idx, 'question', e.target.value)}
                  placeholder="Optional quick question shown beneath this lesson"
                />
              </div>
              {(lesson.check?.options || ['', '', '', '']).map((opt, oIdx) => (
                <div key={oIdx} className="ad-field">
                  <label>Check Option {oIdx + 1}</label>
                  <input
                    value={opt}
                    onChange={(e) => updateLessonCheckOption(idx, oIdx, e.target.value)}
                    placeholder={`Option ${oIdx + 1}`}
                  />
                </div>
              ))}
              <div className="ad-field">
                <label>Correct Check Option</label>
                <select
                  value={lesson.check?.correctIndex || 0}
                  onChange={(e) => updateLessonCheck(idx, 'correctIndex', Number(e.target.value))}
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>Option {n + 1}</option>
                  ))}
                </select>
              </div>
              <div className="ad-field">
                <label>Check Explanation</label>
                <input
                  value={lesson.check?.explanation || ''}
                  onChange={(e) => updateLessonCheck(idx, 'explanation', e.target.value)}
                  placeholder="Why this answer is right"
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Quiz Builder */}
      <section className="ad-card">
        <div className="ad-toolbar">
          <h2 style={{ margin: 0 }}>Quiz Questions ({form.quiz.length})</h2>
          <button type="button" className="ad-btn ad-btn--outline ad-btn--sm" onClick={addQuiz}>
            + Add Question
          </button>
        </div>

        {form.quiz.length === 0 && (
          <p style={{ color: '#6b7f99', margin: 0 }}>No quiz questions yet. Click &ldquo;+ Add Question&rdquo; to include an assessment.</p>
        )}

        {form.quiz.map((q, qIdx) => (
          <div key={qIdx} className="ad-subcard">
            <div className="ad-subcard__head">
              <span>Question {qIdx + 1}</span>
              <button type="button" className="ad-btn ad-btn--danger ad-btn--sm" onClick={() => removeQuiz(qIdx)}>
                Remove
              </button>
            </div>
            <div className="ad-form-grid">
              <div className="ad-field ad-field--full">
                <label>Question</label>
                <input value={q.question} onChange={(e) => updateQuiz(qIdx, 'question', e.target.value)} />
              </div>
              {q.options.map((opt, oIdx) => (
                <div key={oIdx} className="ad-field">
                  <label>Option {oIdx + 1}</label>
                  <input value={opt} onChange={(e) => updateQuizOption(qIdx, oIdx, e.target.value)} />
                </div>
              ))}
              <div className="ad-field">
                <label>Correct Option (0-based index)</label>
                <select value={q.correctIndex} onChange={(e) => updateQuiz(qIdx, 'correctIndex', Number(e.target.value))}>
                  {q.options.map((_, oIdx) => (
                    <option key={oIdx} value={oIdx}>Option {oIdx + 1}</option>
                  ))}
                </select>
              </div>
              <div className="ad-field">
                <label>Explanation</label>
                <input value={q.explanation || ''} onChange={(e) => updateQuiz(qIdx, 'explanation', e.target.value)} />
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="ad-actions-row">
        <button type="submit" className="ad-btn ad-btn--primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        <Link to="/admin/courses" className="ad-btn ad-btn--outline">
          Cancel
        </Link>
      </div>
    </form>
  );
};

export default CourseForm;
