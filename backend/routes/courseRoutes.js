const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const {
  isValidObjectId,
  parsePagination,
  generateCertificateCode,
  recalculateProgress,
} = require('../utils/validators');

const router = express.Router();

const QUIZ_RETRY_COOLDOWN_SECONDS = 60;

const findCourseByIdOrSlug = async (idOrSlug) => {
  if (isValidObjectId(idOrSlug)) {
    const byId = await Course.findById(idOrSlug);
    if (byId) return byId;
  }
  return Course.findOne({ slug: String(idOrSlug).toLowerCase() });
};

const ensureCertificateIfCompleted = async (user, course, enrollment) => {
  if (!enrollment.isCompleted) return null;

  let certificate = await Certificate.findOne({ user: user._id, course: course._id });
  if (!certificate) {
    certificate = await Certificate.create({
      user: user._id,
      course: course._id,
      certificateCode: generateCertificateCode(),
      recipientName: user.name,
      courseTitle: course.title,
      courseCategory: course.category,
      instructor: course.instructor,
      quizScore: course.quiz.length > 0 ? enrollment.bestQuizScore : 100,
    });
  }
  return certificate;
};

// GET /api/courses
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const { search, category, level } = req.query;
    const { page, limit, skip } = parsePagination(req.query, { defaultLimit: 50, maxLimit: 100 });
    const filter = { isPublished: true, isArchived: { $ne: true } };

    if (category && category !== 'All') {
      filter.category = String(category);
    }
    if (level && level !== 'All') {
      filter.level = String(level);
    }
    if (search && String(search).trim()) {
      const escaped = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { summary: regex }, { category: regex }, { instructor: regex }];
    }

    const [courses, total, allCategories] = await Promise.all([
      Course.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Course.countDocuments(filter),
      Course.distinct('category', { isPublished: true, isArchived: { $ne: true } }),
    ]);

    const enrollmentMap = new Map();
    if (req.user) {
      const enrollments = await Enrollment.find({
        user: req.user._id,
        course: { $in: courses.map((c) => c._id) },
      });
      enrollments.forEach((e) => enrollmentMap.set(String(e.course), e));
    }

    const payload = courses.map((course) => {
      const obj = course.toLearnerObject({ includeLessonContent: false });
      const enrollment = enrollmentMap.get(String(course._id));
      obj.enrollment = enrollment
        ? {
            progressPercent: enrollment.progressPercent,
            isCompleted: enrollment.isCompleted,
            quizPassed: enrollment.quizPassed,
            bestQuizScore: enrollment.bestQuizScore,
          }
        : null;
      return obj;
    });

    res.status(200).json({
      courses: payload,
      categories: ['All', ...allCategories.sort()],
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/courses/:id
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const course = await findCourseByIdOrSlug(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const [enrollment, enrollmentCount] = await Promise.all([
      req.user ? Enrollment.findOne({ user: req.user._id, course: course._id }) : null,
      Enrollment.countDocuments({ course: course._id }),
    ]);

    const isAdmin = req.user && req.user.role === 'admin';
    if ((!course.isPublished || course.isArchived) && !isAdmin && !enrollment) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const canViewContent = Boolean(enrollment) || isAdmin;
    const data = course.toLearnerObject({ includeLessonContent: canViewContent });
    data.enrolledCount = enrollmentCount;

    let certificate = null;
    if (req.user && enrollment) {
      certificate = await Certificate.findOne({ user: req.user._id, course: course._id });
    }

    return res.status(200).json({
      course: data,
      enrollment,
      certificate,
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/courses/:id/enroll
router.post('/:id/enroll', protect, async (req, res, next) => {
  try {
    const course = await findCourseByIdOrSlug(req.params.id);
    if (!course || ((!course.isPublished || course.isArchived) && req.user.role !== 'admin')) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    let enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (!enrollment) {
      const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
      enrollment = await Enrollment.create({
        user: req.user._id,
        course: course._id,
        lastLessonId: sortedLessons[0] ? String(sortedLessons[0]._id) : null,
      });
    } else {
      enrollment.lastAccessedAt = new Date();
      await enrollment.save();
    }

    return res.status(200).json({
      message: 'Enrolled successfully.',
      enrollment,
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/courses/:id/learn
router.get('/:id/learn', protect, async (req, res, next) => {
  try {
    const course = await findCourseByIdOrSlug(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    let enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (!enrollment) {
      if (req.user.role === 'admin') {
        const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
        enrollment = await Enrollment.create({
          user: req.user._id,
          course: course._id,
          lastLessonId: sortedLessons[0] ? String(sortedLessons[0]._id) : null,
        });
      } else {
        if (!course.isPublished || course.isArchived) {
          return res.status(404).json({ message: 'Course not found.' });
        }
        return res.status(403).json({ message: 'Please enroll in this course to access lessons.' });
      }
    }

    enrollment.lastAccessedAt = new Date();
    recalculateProgress(enrollment, course);
    await enrollment.save();

    const certificate = await ensureCertificateIfCompleted(req.user, course, enrollment);

    return res.status(200).json({
      course: course.toLearnerObject({ includeLessonContent: true }),
      enrollment,
      certificate,
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/courses/:id/lessons/:lessonId/toggle
router.post('/:id/lessons/:lessonId/toggle', protect, async (req, res, next) => {
  try {
    const course = await findCourseByIdOrSlug(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const lessonExists = course.lessons.some((l) => String(l._id) === String(req.params.lessonId));
    if (!lessonExists) {
      return res.status(404).json({ message: 'Lesson not found in this course.' });
    }

    const enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (!enrollment) {
      return res.status(403).json({ message: 'Please enroll in this course first.' });
    }

    const lessonIdStr = String(req.params.lessonId);
    const set = new Set(enrollment.completedLessonIds.map(String));
    const forceComplete = typeof req.body.completed === 'boolean' ? req.body.completed : null;

    if (forceComplete === true) {
      set.add(lessonIdStr);
    } else if (forceComplete === false) {
      set.delete(lessonIdStr);
    } else if (set.has(lessonIdStr)) {
      set.delete(lessonIdStr);
    } else {
      set.add(lessonIdStr);
    }

    enrollment.completedLessonIds = Array.from(set);
    enrollment.lastLessonId = lessonIdStr;
    enrollment.lastAccessedAt = new Date();
    recalculateProgress(enrollment, course);
    await enrollment.save();

    const certificate = await ensureCertificateIfCompleted(req.user, course, enrollment);

    return res.status(200).json({
      message: set.has(lessonIdStr) ? 'Lesson marked complete.' : 'Lesson marked incomplete.',
      enrollment,
      certificate,
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/courses/:id/quiz/submit
router.post('/:id/quiz/submit', protect, async (req, res, next) => {
  try {
    const course = await findCourseByIdOrSlug(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    if (!course.quiz.length) {
      return res.status(400).json({ message: 'This course does not have a quiz.' });
    }

    const enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (!enrollment) {
      return res.status(403).json({ message: 'Please enroll in this course first.' });
    }

    // Enforce short cooldown after a failed attempt to prevent instant answer brute-forcing
    const attempts = enrollment.quizAttempts || [];
    const lastAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
    if (lastAttempt && !lastAttempt.passed && lastAttempt.submittedAt) {
      const elapsedSec = (Date.now() - new Date(lastAttempt.submittedAt).getTime()) / 1000;
      if (elapsedSec < QUIZ_RETRY_COOLDOWN_SECONDS) {
        const retryAfterSeconds = Math.ceil(QUIZ_RETRY_COOLDOWN_SECONDS - elapsedSec);
        return res.status(429).json({
          message: `Please review the lesson material and wait ${retryAfterSeconds}s before retaking the quiz.`,
          retryAfterSeconds,
        });
      }
    }

    const answers = req.body.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
    let correctCount = 0;

    const evaluated = course.quiz.map((q) => {
      const submittedRaw = answers[String(q._id)];
      const selectedIndex = typeof submittedRaw === 'number' ? submittedRaw : Number(submittedRaw);
      const isCorrect = Number.isInteger(selectedIndex) && selectedIndex === q.correctIndex;
      if (isCorrect) correctCount += 1;

      return {
        questionId: q._id,
        question: q.question,
        selectedIndex: Number.isInteger(selectedIndex) ? selectedIndex : null,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation || '',
      };
    });

    const totalQuestions = course.quiz.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= course.passingScore;

    // Only expose correctIndex once the learner has passed (avoid instant scrape-and-retake)
    const results = passed
      ? evaluated
      : evaluated.map(({ correctIndex: _hidden, ...rest }) => rest);

    enrollment.quizAttempts.push({ score, passed, correctCount, totalQuestions });
    enrollment.bestQuizScore = Math.max(enrollment.bestQuizScore || 0, score);
    enrollment.quizPassed = Boolean(enrollment.quizPassed || passed);
    enrollment.lastAccessedAt = new Date();
    recalculateProgress(enrollment, course);
    await enrollment.save();

    const certificate = await ensureCertificateIfCompleted(req.user, course, enrollment);

    return res.status(200).json({
      score,
      passingScore: course.passingScore,
      passed,
      correctCount,
      totalQuestions,
      retryCooldownSeconds: passed ? 0 : QUIZ_RETRY_COOLDOWN_SECONDS,
      results,
      enrollment,
      certificate,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
