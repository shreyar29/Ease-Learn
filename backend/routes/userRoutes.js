const express = require('express');
const User = require('../models/User');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');
const { protect, signAuthToken, attachAuthCookie } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/user/dashboard
router.get('/dashboard', protect, async (req, res, next) => {
  try {
    const [enrollments, certificates] = await Promise.all([
      Enrollment.find({ user: req.user._id })
        .populate(
          'course',
          'title slug summary category level duration accent iconKey instructor lessons quiz isPublished isArchived'
        )
        .sort({ lastAccessedAt: -1 }),
      Certificate.find({ user: req.user._id }).sort({ issuedAt: -1 }),
    ]);

    const activeEnrollments = enrollments.filter((e) => e.course);

    const quizScores = activeEnrollments
      .filter((e) => e.quizAttempts && e.quizAttempts.length > 0)
      .map((e) => e.bestQuizScore);

    const averageQuizScore = quizScores.length
      ? Math.round(quizScores.reduce((sum, s) => sum + s, 0) / quizScores.length)
      : null;

    const mappedEnrollments = activeEnrollments.map((e) => ({
      _id: e._id,
      courseId: e.course._id,
      title: e.course.title,
      slug: e.course.slug,
      summary: e.course.summary,
      category: e.course.category,
      level: e.course.level,
      duration: e.course.duration,
      accent: e.course.accent,
      iconKey: e.course.iconKey || 'code',
      instructor: e.course.instructor,
      isArchived: Boolean(e.course.isArchived),
      lessonCount: e.course.lessons.length,
      completedLessons: e.completedLessonIds.length,
      quizCount: e.course.quiz.length,
      bestQuizScore: e.bestQuizScore,
      quizPassed: e.quizPassed,
      progressPercent: e.progressPercent,
      isCompleted: e.isCompleted,
      lastLessonId: e.lastLessonId,
      lastAccessedAt: e.lastAccessedAt,
      completedAt: e.completedAt,
    }));

    res.status(200).json({
      user: req.user.toPublic(),
      stats: {
        enrolledCount: mappedEnrollments.length,
        completedCount: mappedEnrollments.filter((e) => e.isCompleted).length,
        inProgressCount: mappedEnrollments.filter((e) => !e.isCompleted).length,
        certificateCount: certificates.length,
        averageQuizScore,
      },
      enrollments: mappedEnrollments,
      certificates,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/user/profile
router.get('/profile', protect, async (req, res, next) => {
  try {
    const [enrollments, certificates] = await Promise.all([
      Enrollment.find({ user: req.user._id }).populate('course', 'title category level'),
      Certificate.find({ user: req.user._id }).sort({ issuedAt: -1 }),
    ]);

    const completed = enrollments.filter((e) => e.isCompleted && e.course);
    const quizScores = enrollments
      .filter((e) => e.quizAttempts && e.quizAttempts.length > 0)
      .map((e) => e.bestQuizScore);
    const averageQuizScore = quizScores.length
      ? Math.round(quizScores.reduce((sum, s) => sum + s, 0) / quizScores.length)
      : null;

    res.status(200).json({
      user: req.user.toPublic(),
      stats: {
        enrolledCount: enrollments.filter((e) => e.course).length,
        completedCount: completed.length,
        certificateCount: certificates.length,
        averageQuizScore,
      },
      completedCourses: completed.map((e) => ({
        courseId: e.course._id,
        title: e.course.title,
        category: e.course.category,
        completedAt: e.completedAt,
        bestQuizScore: e.bestQuizScore,
      })),
      certificates,
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/user/profile
router.put('/profile', protect, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const bio = String(req.body.bio || '').trim();
    const syncCertificateNames = Boolean(req.body.syncCertificateNames);

    if (name.length < 2) {
      return res.status(400).json({ message: 'Name must be at least 2 characters.' });
    }
    if (bio.length > 300) {
      return res.status(400).json({ message: 'Bio cannot exceed 300 characters.' });
    }

    req.user.name = name;
    req.user.bio = bio;
    await req.user.save();

    if (syncCertificateNames) {
      await Certificate.updateMany({ user: req.user._id }, { $set: { recipientName: name } });
    }

    const certificates = syncCertificateNames
      ? await Certificate.find({ user: req.user._id }).sort({ issuedAt: -1 })
      : undefined;

    return res.status(200).json({
      message: syncCertificateNames
        ? 'Profile and existing certificate recipient names updated.'
        : 'Profile updated successfully.',
      user: req.user.toPublic(),
      ...(certificates ? { certificates } : {}),
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/user/password
router.put('/password', protect, async (req, res, next) => {
  try {
    const currentPassword = String(req.body.currentPassword || '');
    const newPassword = String(req.body.newPassword || '');

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: 'Please provide both your current and new password.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters long.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect.' });
    }

    // Rotate tokenVersion to revoke all previously issued sessions on other devices
    user.password = newPassword;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    user.passwordChangedAt = new Date();
    await user.save();

    // Keep the current session seamlessly authenticated with a fresh JWT
    const token = signAuthToken(user);
    attachAuthCookie(res, token);

    return res.status(200).json({
      message: 'Password updated and other active sessions signed out.',
      token,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
