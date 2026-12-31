const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const {
  isValidObjectId,
  slugify,
  sanitizeSafeUrl,
  parsePagination,
} = require('../utils/validators');

const router = express.Router();

// Every admin route requires a valid session belonging to an admin user
router.use(protect, requireAdmin);

const VALID_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];
const VALID_ACCENTS = ['cobalt', 'cyan', 'indigo', 'emerald', 'navy'];
const VALID_ICONS = [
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

const sanitizeLessons = (rawLessons) => {
  if (!Array.isArray(rawLessons)) return [];
  return rawLessons
    .filter((l) => l && String(l.title || '').trim() && String(l.content || '').trim())
    .map((l, idx) => {
      const lesson = {
        ...(l._id && isValidObjectId(l._id) ? { _id: l._id } : {}),
        title: String(l.title).trim(),
        duration: String(l.duration || '10 min').trim(),
        content: String(l.content).trim(),
        videoUrl: sanitizeSafeUrl(l.videoUrl),
        order: idx + 1,
      };
      if (l.check && String(l.check.question || '').trim() && Array.isArray(l.check.options)) {
        const options = l.check.options.map((o) => String(o || '').trim()).filter(Boolean);
        if (options.length >= 2) {
          const ci = Number(l.check.correctIndex);
          lesson.check = {
            question: String(l.check.question).trim(),
            options,
            correctIndex: Number.isInteger(ci) && ci >= 0 && ci < options.length ? ci : 0,
            explanation: String(l.check.explanation || '').trim(),
          };
        }
      }
      return lesson;
    });
};

const sanitizeQuiz = (rawQuiz) => {
  if (!Array.isArray(rawQuiz)) return [];
  return rawQuiz
    .filter((q) => q && String(q.question || '').trim() && Array.isArray(q.options))
    .map((q) => {
      const options = q.options.map((o) => String(o || '').trim()).filter(Boolean);
      const idx = Number(q.correctIndex);
      const correctIndex = Number.isInteger(idx) && idx >= 0 && idx < options.length ? idx : 0;
      return {
        ...(q._id && isValidObjectId(q._id) ? { _id: q._id } : {}),
        question: String(q.question).trim(),
        options,
        correctIndex,
        explanation: String(q.explanation || '').trim(),
      };
    })
    .filter((q) => q.options.length >= 2);
};

const sanitizeCoursePayload = (body) => {
  const weeksRaw = Number(body.weeks);
  const passingScoreRaw = Number(body.passingScore);

  return {
    title: String(body.title || '').trim(),
    summary: String(body.summary || '').trim(),
    description: String(body.description || '').trim(),
    category: String(body.category || 'General').trim(),
    level: VALID_LEVELS.includes(body.level) ? body.level : 'Beginner',
    duration: String(body.duration || '4 weeks').trim(),
    instructor: String(body.instructor || 'Ease-Learn Faculty').trim(),
    accent: VALID_ACCENTS.includes(body.accent) ? body.accent : 'cobalt',
    iconKey: VALID_ICONS.includes(body.iconKey) ? body.iconKey : 'code',
    weeks: Number.isFinite(weeksRaw) && weeksRaw >= 1 ? Math.min(52, Math.round(weeksRaw)) : 4,
    skills: Array.isArray(body.skills)
      ? body.skills.map((s) => String(s || '').trim()).filter(Boolean)
      : [],
    outcomes: Array.isArray(body.outcomes)
      ? body.outcomes.map((o) => String(o || '').trim()).filter(Boolean)
      : [],
    prerequisites: String(body.prerequisites || 'None required.').trim(),
    isPublished: typeof body.isPublished === 'boolean' ? body.isPublished : true,
    passingScore: Number.isFinite(passingScoreRaw)
      ? Math.max(0, Math.min(100, Math.round(passingScoreRaw)))
      : 70,
    lessons: sanitizeLessons(body.lessons),
    quiz: sanitizeQuiz(body.quiz),
  };
};

// GET /api/admin/dashboard
router.get('/dashboard', async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalCourses,
      publishedCourses,
      totalEnrollments,
      completedEnrollments,
      totalCertificates,
      totalSubscribers,
      recentUsers,
      recentEnrollments,
    ] = await Promise.all([
      User.countDocuments({}),
      Course.countDocuments({ isArchived: { $ne: true } }),
      Course.countDocuments({ isPublished: true, isArchived: { $ne: true } }),
      Enrollment.countDocuments({}),
      Enrollment.countDocuments({ isCompleted: true }),
      Certificate.countDocuments({}),
      NewsletterSubscriber.countDocuments({}),
      User.find({}).sort({ createdAt: -1 }).limit(5).select('name email role createdAt'),
      Enrollment.find({})
        .populate('user', 'name email')
        .populate('course', 'title category')
        .sort({ updatedAt: -1 })
        .limit(6),
    ]);

    res.status(200).json({
      stats: {
        totalUsers,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        completedEnrollments,
        totalCertificates,
        totalSubscribers,
        completionRate: totalEnrollments
          ? Math.round((completedEnrollments / totalEnrollments) * 100)
          : 0,
      },
      recentUsers,
      recentEnrollments: recentEnrollments
        .filter((e) => e.user && e.course)
        .map((e) => ({
          _id: e._id,
          userName: e.user.name,
          userEmail: e.user.email,
          courseTitle: e.course.title,
          progressPercent: e.progressPercent,
          isCompleted: e.isCompleted,
          updatedAt: e.updatedAt,
        })),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/courses
router.get('/courses', async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query, { defaultLimit: 50, maxLimit: 100 });
    const includeArchived = req.query.includeArchived !== 'false';
    const filter = includeArchived ? {} : { isArchived: { $ne: true } };

    const [courses, total, enrollStats, certStats] = await Promise.all([
      Course.find(filter).sort({ isArchived: 1, createdAt: -1 }).skip(skip).limit(limit),
      Course.countDocuments(filter),
      Enrollment.aggregate([
        {
          $group: {
            _id: '$course',
            enrolledCount: { $sum: 1 },
            completedCount: { $sum: { $cond: ['$isCompleted', 1, 0] } },
          },
        },
      ]),
      Certificate.aggregate([
        { $group: { _id: '$course', certificateCount: { $sum: 1 } } },
      ]),
    ]);

    const enrollMap = new Map(enrollStats.map((s) => [String(s._id), s]));
    const certMap = new Map(certStats.map((s) => [String(s._id), s.certificateCount]));

    res.status(200).json({
      courses: courses.map((c) => {
        const stats = enrollMap.get(String(c._id)) || { enrolledCount: 0, completedCount: 0 };
        return {
          _id: c._id,
          title: c.title,
          slug: c.slug,
          category: c.category,
          level: c.level,
          duration: c.duration,
          instructor: c.instructor,
          accent: c.accent,
          isPublished: c.isPublished,
          isArchived: Boolean(c.isArchived),
          archivedAt: c.archivedAt || null,
          lessonCount: c.lessons.length,
          quizCount: c.quiz.length,
          enrolledCount: stats.enrolledCount,
          completedCount: stats.completedCount,
          certificateCount: certMap.get(String(c._id)) || 0,
          createdAt: c.createdAt,
          updatedAt: c.updatedAt,
        };
      }),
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

// GET /api/admin/courses/:id
router.get('/courses/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course identifier.' });
    }
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    return res.status(200).json({ course });
  } catch (err) {
    return next(err);
  }
});

// POST /api/admin/courses
router.post('/courses', async (req, res, next) => {
  try {
    const payload = sanitizeCoursePayload(req.body);
    if (!payload.title || !payload.summary || !payload.description) {
      return res.status(400).json({ message: 'Title, summary, and description are required.' });
    }

    let slug = slugify(payload.title) || `course-${Date.now()}`;
    const existingSlug = await Course.findOne({ slug });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const course = await Course.create({ ...payload, slug });
    return res.status(201).json({ message: 'Course created successfully.', course });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/admin/courses/:id (clean partial updates without cloning whole document)
router.put('/courses/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course identifier.' });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const body = req.body || {};
    const has = (key) => Object.prototype.hasOwnProperty.call(body, key);

    if (has('title')) {
      const title = String(body.title || '').trim();
      if (!title) return res.status(400).json({ message: 'Title cannot be empty.' });
      course.title = title;
    }
    if (has('summary')) {
      const summary = String(body.summary || '').trim();
      if (!summary) return res.status(400).json({ message: 'Summary cannot be empty.' });
      course.summary = summary;
    }
    if (has('description')) {
      const description = String(body.description || '').trim();
      if (!description) return res.status(400).json({ message: 'Description cannot be empty.' });
      course.description = description;
    }
    if (has('category')) course.category = String(body.category || 'General').trim();
    if (has('level') && VALID_LEVELS.includes(body.level)) course.level = body.level;
    if (has('duration')) course.duration = String(body.duration || '4 weeks').trim();
    if (has('instructor')) course.instructor = String(body.instructor || 'Ease-Learn Faculty').trim();
    if (has('accent') && VALID_ACCENTS.includes(body.accent)) course.accent = body.accent;
    if (has('iconKey') && VALID_ICONS.includes(body.iconKey)) course.iconKey = body.iconKey;
    if (has('weeks')) {
      const w = Number(body.weeks);
      if (Number.isFinite(w) && w >= 1) course.weeks = Math.min(52, Math.round(w));
    }
    if (has('passingScore')) {
      const p = Number(body.passingScore);
      if (Number.isFinite(p)) course.passingScore = Math.max(0, Math.min(100, Math.round(p)));
    }
    if (has('isPublished') && typeof body.isPublished === 'boolean') {
      course.isPublished = body.isPublished;
    }
    if (has('prerequisites')) {
      course.prerequisites = String(body.prerequisites || 'None required.').trim();
    }
    if (has('skills') && Array.isArray(body.skills)) {
      course.skills = body.skills.map((s) => String(s || '').trim()).filter(Boolean);
    }
    if (has('outcomes') && Array.isArray(body.outcomes)) {
      course.outcomes = body.outcomes.map((o) => String(o || '').trim()).filter(Boolean);
    }
    if (has('lessons')) course.lessons = sanitizeLessons(body.lessons);
    if (has('quiz')) course.quiz = sanitizeQuiz(body.quiz);

    await course.save();

    return res.status(200).json({ message: 'Course updated successfully.', course });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/admin/courses/:id (soft-archive to preserve issued certificates & verify links)
router.delete('/courses/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course identifier.' });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    course.isPublished = false;
    course.isArchived = true;
    course.archivedAt = new Date();
    await course.save();

    return res.status(200).json({
      message: 'Course archived. Existing enrollments and issued certificates remain intact.',
      course,
    });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/admin/courses/:id/restore
router.patch('/courses/:id/restore', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course identifier.' });
    }
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { $set: { isArchived: false, archivedAt: null } },
      { new: true }
    );
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    return res.status(200).json({ message: 'Course restored from archive.', course });
  } catch (err) {
    return next(err);
  }
});

// GET /api/admin/users
router.get('/users', async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query, { defaultLimit: 50, maxLimit: 100 });

    const [users, total] = await Promise.all([
      User.find({})
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('name email role bio createdAt'),
      User.countDocuments({}),
    ]);

    const userIds = users.map((u) => u._id);
    const [enrollments, certificates] = await Promise.all([
      Enrollment.find({ user: { $in: userIds } }).populate('course', 'title'),
      Certificate.find({ user: { $in: userIds } }),
    ]);

    const enrollByUser = new Map();
    enrollments.forEach((e) => {
      if (!e.course) return;
      const key = String(e.user);
      if (!enrollByUser.has(key)) enrollByUser.set(key, []);
      enrollByUser.get(key).push({
        courseId: e.course._id,
        title: e.course.title,
        progressPercent: e.progressPercent,
        isCompleted: e.isCompleted,
      });
    });

    const certsByUser = new Map();
    certificates.forEach((c) => {
      const key = String(c.user);
      certsByUser.set(key, (certsByUser.get(key) || 0) + 1);
    });

    res.status(200).json({
      users: users.map((u) => {
        const list = enrollByUser.get(String(u._id)) || [];
        return {
          id: u._id,
          name: u.name,
          email: u.email,
          role: u.role,
          createdAt: u.createdAt,
          enrolledCount: list.length,
          completedCount: list.filter((x) => x.isCompleted).length,
          certificateCount: certsByUser.get(String(u._id)) || 0,
          enrollments: list,
        };
      }),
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

// PATCH /api/admin/users/:id/role
router.patch('/users/:id/role', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user identifier.' });
    }
    const role = req.body.role;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Role must be "user" or "admin".' });
    }
    if (String(req.params.id) === String(req.user._id) && role !== 'admin') {
      return res.status(400).json({ message: 'You cannot remove your own admin role.' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ message: 'User role updated.', user: user.toPublic() });
  } catch (err) {
    return next(err);
  }
});

// GET /api/admin/certificates
router.get('/certificates', async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query, { defaultLimit: 50, maxLimit: 100 });
    const [certificates, total] = await Promise.all([
      Certificate.find({})
        .populate('user', 'name email')
        .sort({ issuedAt: -1 })
        .skip(skip)
        .limit(limit),
      Certificate.countDocuments({}),
    ]);
    res.status(200).json({
      certificates,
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

// DELETE /api/admin/certificates/:id
router.delete('/certificates/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid certificate identifier.' });
    }
    const deleted = await Certificate.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Certificate not found.' });
    }
    return res.status(200).json({ message: 'Certificate revoked.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
