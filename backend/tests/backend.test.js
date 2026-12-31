const test = require('node:test');
const assert = require('node:assert/strict');
const {
  isValidEmail,
  slugify,
  sanitizeSafeUrl,
  parsePagination,
  generateCertificateCode,
  recalculateProgress,
} = require('../utils/validators');
const Course = require('../models/Course');
const User = require('../models/User');

test('isValidEmail validates normal and invalid addresses', () => {
  assert.equal(isValidEmail('learner@easelearn.dev'), true);
  assert.equal(isValidEmail('  USER@EXAMPLE.COM  '), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('foo@bar'), false);
});

test('slugify generates clean lowercase URL slugs', () => {
  assert.equal(
    slugify('C & C++ Systems Programming'),
    'c-c-systems-programming'
  );
  assert.equal(slugify('  Deep Learning & GenAI!! '), 'deep-learning-genai');
});

test('sanitizeSafeUrl permits only http/https and blocks javascript: XSS', () => {
  assert.equal(sanitizeSafeUrl('https://youtube.com/watch?v=123'), 'https://youtube.com/watch?v=123');
  assert.equal(sanitizeSafeUrl('http://example.com/demo'), 'http://example.com/demo');
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeSafeUrl('not a url'), '');
  assert.equal(sanitizeSafeUrl(''), '');
});

test('parsePagination enforces defaults and max limits', () => {
  assert.deepEqual(parsePagination({}), { page: 1, limit: 20, skip: 0 });
  assert.deepEqual(parsePagination({ page: '3', limit: '15' }), { page: 3, limit: 15, skip: 30 });
  assert.deepEqual(
    parsePagination({ page: '-5', limit: '9999' }, { maxLimit: 50 }),
    { page: 1, limit: 50, skip: 0 }
  );
});

test('generateCertificateCode returns EL-YYYY-HEX8 format', () => {
  const code = generateCertificateCode();
  assert.match(code, /^EL-\d{4}-[0-9A-F]{8}$/);
});

test('recalculateProgress cleans stale lesson IDs and calculates completion accurately', () => {
  const course = {
    lessons: [{ _id: 'l1' }, { _id: 'l2' }],
    quiz: [{ _id: 'q1' }],
  };
  const enrollment = {
    completedLessonIds: ['l1', 'deleted-lesson-id'],
    quizPassed: false,
    progressPercent: 0,
    isCompleted: false,
    completedAt: null,
  };

  recalculateProgress(enrollment, course);
  assert.deepEqual(enrollment.completedLessonIds, ['l1']);
  assert.equal(enrollment.progressPercent, 33);
  assert.equal(enrollment.isCompleted, false);

  enrollment.completedLessonIds.push('l2');
  enrollment.quizPassed = true;
  recalculateProgress(enrollment, course);
  assert.equal(enrollment.progressPercent, 100);
  assert.equal(enrollment.isCompleted, true);
  assert.ok(enrollment.completedAt instanceof Date);
});

test('Course.toLearnerObject strips quiz answers while exposing lesson checks inside player', () => {
  const doc = new Course({
    title: 'Test Course',
    slug: 'test-course',
    summary: 'Short summary',
    description: 'Detailed description',
    category: 'Testing',
    lessons: [
      {
        title: 'Lesson 1',
        content: 'Body',
        order: 1,
        check: {
          question: '2+2?',
          options: ['3', '4'],
          correctIndex: 1,
          explanation: 'Math.',
        },
      },
    ],
    quiz: [
      {
        question: 'Capital of France?',
        options: ['Berlin', 'Paris'],
        correctIndex: 1,
        explanation: 'Geography.',
      },
    ],
  });

  const publicObj = doc.toLearnerObject({ includeLessonContent: false });
  assert.equal(publicObj.quiz[0].correctIndex, undefined);
  assert.equal(publicObj.lessons[0].content, undefined);

  const learnerObj = doc.toLearnerObject({ includeLessonContent: true });
  assert.equal(learnerObj.quiz[0].correctIndex, undefined);
  assert.equal(learnerObj.lessons[0].check.question, '2+2?');
  assert.equal(learnerObj.lessons[0].check.correctIndex, 1);
});

test('User.toPublic omits password and sensitive reset/token fields', () => {
  const user = new User({
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'StrongPassword1!',
    role: 'user',
    tokenVersion: 3,
    resetPasswordToken: 'hashed',
  });
  const pub = user.toPublic();
  assert.equal(pub.name, 'Ada Lovelace');
  assert.equal(pub.password, undefined);
  assert.equal(pub.tokenVersion, undefined);
  assert.equal(pub.resetPasswordToken, undefined);
});
