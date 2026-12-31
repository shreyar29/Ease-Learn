const crypto = require('crypto');
const mongoose = require('mongoose');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (email) => EMAIL_RE.test(String(email || '').trim().toLowerCase());

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const sanitizeSafeUrl = (raw) => {
  const value = String(raw || '').trim();
  if (!value) return '';
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch (_err) {
    return '';
  }
};

const parsePagination = (query = {}, { defaultLimit = 20, maxLimit = 100 } = {}) => {
  const rawPage = Number(query.page);
  const rawLimit = Number(query.limit);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const limit =
    Number.isFinite(rawLimit) && rawLimit >= 1
      ? Math.min(maxLimit, Math.floor(rawLimit))
      : defaultLimit;
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const generateCertificateCode = () => {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `EL-${year}-${suffix}`;
};

const recalculateProgress = (enrollment, course) => {
  const validLessonIds = new Set(course.lessons.map((l) => String(l._id)));
  const completedSet = new Set(
    (enrollment.completedLessonIds || []).filter((id) => validLessonIds.has(String(id)))
  );
  enrollment.completedLessonIds = Array.from(completedSet);

  const hasLessons = course.lessons.length > 0;
  const hasQuiz = course.quiz.length > 0;
  const totalSteps = course.lessons.length + (hasQuiz ? 1 : 0);

  if (totalSteps === 0) {
    enrollment.progressPercent = 100;
    enrollment.isCompleted = true;
    return enrollment;
  }

  const completedSteps = completedSet.size + (hasQuiz && enrollment.quizPassed ? 1 : 0);
  enrollment.progressPercent = Math.min(100, Math.round((completedSteps / totalSteps) * 100));

  const lessonsDone = !hasLessons || completedSet.size === course.lessons.length;
  const quizDone = !hasQuiz || Boolean(enrollment.quizPassed);

  const wasCompleted = enrollment.isCompleted;
  enrollment.isCompleted = lessonsDone && quizDone;
  if (enrollment.isCompleted && !wasCompleted) {
    enrollment.completedAt = new Date();
  }
  return enrollment;
};

module.exports = {
  isValidEmail,
  isValidObjectId,
  slugify,
  sanitizeSafeUrl,
  parsePagination,
  generateCertificateCode,
  recalculateProgress,
};
