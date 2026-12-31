const jwt = require('jsonwebtoken');
const User = require('../models/User');

const AUTH_COOKIE_NAME = 'el_token';

const extractToken = (req) => {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  if (req.cookies && req.cookies[AUTH_COOKIE_NAME]) {
    return String(req.cookies[AUTH_COOKIE_NAME]).trim();
  }
  return null;
};

const signAuthToken = (user) =>
  jwt.sign(
    {
      id: user._id,
      tv: user.tokenVersion || 0,
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

const getAuthCookieOptions = () => {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

const attachAuthCookie = (res, token) => {
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
};

const clearAuthCookie = (res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    path: '/',
  });
};

const verifyUserFromToken = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id);
  if (!user) return null;
  const currentVersion = user.tokenVersion || 0;
  const tokenVersion = typeof decoded.tv === 'number' ? decoded.tv : 0;
  if (tokenVersion !== currentVersion) return null;
  return user;
};

const protect = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ message: 'Authentication required. Please sign in.' });
  }

  try {
    const user = await verifyUserFromToken(token);
    if (!user) {
      return res.status(401).json({ message: 'Session is no longer valid. Please sign in again.' });
    }
    req.user = user;
    return next();
  } catch (_err) {
    return res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' });
  }
};

const optionalAuth = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) return next();

  try {
    const user = await verifyUserFromToken(token);
    if (user) req.user = user;
  } catch (_err) {
    // Ignore invalid tokens for public routes
  }
  return next();
};

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  return next();
};

module.exports = {
  AUTH_COOKIE_NAME,
  signAuthToken,
  attachAuthCookie,
  clearAuthCookie,
  protect,
  optionalAuth,
  requireAdmin,
};
