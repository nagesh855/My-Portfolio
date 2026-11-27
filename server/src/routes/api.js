const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const authMiddleware = require('../middleware/auth');
const controllers = require('../controllers/index');

// Rate limiter for guestbook messages (public write endpoint)
const messageLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 guestbook entries per 15 minutes
  message: { message: 'Too many messages sent from this IP, please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiter for login endpoint
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login attempts per 15 minutes
  message: { message: 'Too many login attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Middleware to evaluate validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Health
router.get('/health', controllers.getHealth);

// Profile
router.get('/profile', controllers.getProfile);

// Projects
router.get('/projects', controllers.getProjects);
router.post(
  '/projects',
  authMiddleware,
  [
    body('title').trim().notEmpty().withMessage('Project title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('timeline').trim().notEmpty().withMessage('Timeline is required'),
  ],
  handleValidationErrors,
  controllers.createProject
);
router.put(
  '/projects/:id',
  authMiddleware,
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
  ],
  handleValidationErrors,
  controllers.updateProject
);
router.delete('/projects/:id', authMiddleware, controllers.deleteProject);

// Certificates
router.get('/certificates', controllers.getCertificates);

// Guestbook Messages
router.get('/messages', controllers.getMessages);
router.post(
  '/messages',
  messageLimiter,
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ max: 40 })
      .withMessage('Name cannot exceed 40 characters')
      .escape(),
    body('text')
      .trim()
      .notEmpty()
      .withMessage('Message text is required')
      .isLength({ max: 240 })
      .withMessage('Message cannot exceed 240 characters')
      .escape(),
  ],
  handleValidationErrors,
  controllers.createMessage
);
router.delete('/messages/:id', authMiddleware, controllers.deleteMessage);

// Auth
router.post(
  '/auth/login',
  loginLimiter,
  [
    body('email').trim().isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  handleValidationErrors,
  controllers.loginAdmin
);

module.exports = router;
