const express = require('express');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { isValidEmail, isValidObjectId, parsePagination } = require('../utils/validators');

const router = express.Router();

// POST /api/newsletter (public)
router.post('/', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({
        message: 'You are already subscribed to Ease-Learn updates.',
        alreadySubscribed: true,
        subscriber: { id: existing._id, email: existing.email },
      });
    }

    const subscriber = await NewsletterSubscriber.create({
      email,
      source: String(req.body.source || 'landing-page').trim(),
    });

    return res.status(201).json({
      message: 'Subscribed successfully to Ease-Learn updates.',
      alreadySubscribed: false,
      subscriber: { id: subscriber._id, email: subscriber.email },
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/newsletter (admin)
router.get('/', protect, requireAdmin, async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query, { defaultLimit: 50, maxLimit: 200 });
    const [subscribers, total] = await Promise.all([
      NewsletterSubscriber.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
      NewsletterSubscriber.countDocuments({}),
    ]);
    res.status(200).json({
      subscribers,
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

// DELETE /api/newsletter/:id (admin)
router.delete('/:id', protect, requireAdmin, async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid subscriber identifier.' });
    }
    const deleted = await NewsletterSubscriber.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Subscriber not found.' });
    }
    return res.status(200).json({ message: 'Subscriber removed.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
