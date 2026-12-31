const express = require('express');
const Certificate = require('../models/Certificate');
const { protect } = require('../middleware/authMiddleware');
const { isValidObjectId } = require('../utils/validators');

const router = express.Router();

// GET /api/certificates/verify/:code (public)
router.get('/verify/:code', async (req, res, next) => {
  try {
    const code = String(req.params.code || '').trim().toUpperCase();
    const certificate = await Certificate.findOne({ certificateCode: code });
    if (!certificate) {
      return res.status(404).json({ valid: false, message: 'Certificate not found.' });
    }
    return res.status(200).json({ valid: true, certificate });
  } catch (err) {
    return next(err);
  }
});

// GET /api/certificates
router.get('/', protect, async (req, res, next) => {
  try {
    const certificates = await Certificate.find({ user: req.user._id })
      .populate('course', 'category level duration slug')
      .sort({ issuedAt: -1 });
    res.status(200).json({ certificates });
  } catch (err) {
    next(err);
  }
});

// GET /api/certificates/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid certificate identifier.' });
    }

    const certificate = await Certificate.findById(req.params.id).populate(
      'course',
      'category level duration instructor slug'
    );
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found.' });
    }

    const isOwner = String(certificate.user) === String(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You do not have permission to view this certificate.' });
    }

    return res.status(200).json({ certificate });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
