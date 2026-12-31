const crypto = require('crypto');
const express = require('express');
const User = require('../models/User');
const {
  protect,
  signAuthToken,
  attachAuthCookie,
  clearAuthCookie,
} = require('../middleware/authMiddleware');
const { isValidEmail } = require('../utils/validators');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (name.length < 2) {
      return res
        .status(400)
        .json({ message: 'Please enter your full name (at least 2 characters).' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    // Always register new signups as regular learners
    const user = await User.create({ name, email, password, role: 'user' });
    const token = signAuthToken(user);
    attachAuthCookie(res, token);

    return res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: user.toPublic(),
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({ message: 'Please enter a valid email and password.' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signAuthToken(user);
    attachAuthCookie(res, token);

    return res.status(200).json({
      message: 'Signed in successfully.',
      token,
      user: user.toPublic(),
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/logout
router.post('/logout', (_req, res) => {
  clearAuthCookie(res);
  return res.status(200).json({ message: 'Signed out successfully.' });
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const user = await User.findOne({ email });
    // Always return a generic success message to prevent email enumeration
    const genericMsg =
      'If an account exists for that email, a password reset link has been generated.';

    if (!user) {
      return res.status(200).json({ message: genericMsg });
    }

    const rawToken = crypto.randomBytes(24).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
    await user.save({ validateBeforeSave: false });

    // In local dev without SMTP configured, log a concise reset hint to server stdout only.
    if (process.env.NODE_ENV !== 'production') {
      const origin = (process.env.CLIENT_ORIGIN || 'http://localhost:3000').split(',')[0].trim();
      console.log(
        `[Dev Password Reset] ${email} -> ${origin}/reset-password/${rawToken} (expires in 30m)`
      );
    }

    return res.status(200).json({ message: genericMsg });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', async (req, res, next) => {
  try {
    const rawToken = String(req.body.token || '').trim();
    const newPassword = String(req.body.newPassword || '');

    if (!rawToken) {
      return res.status(400).json({ message: 'Reset token is required.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
    }

    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({ message: 'Reset token is invalid or has expired.' });
    }

    user.password = newPassword;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    user.passwordChangedAt = new Date();
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    const token = signAuthToken(user);
    attachAuthCookie(res, token);

    return res.status(200).json({
      message: 'Password has been reset successfully. You are now signed in.',
      token,
      user: user.toPublic(),
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.status(200).json({ user: req.user.toPublic() });
});

module.exports = router;
