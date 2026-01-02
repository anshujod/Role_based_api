const express = require('express');
const router = express.Router();

const {
    register,
    login,
    logout,
    getMe,
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/logout', protect, logout);
router.get('/me', protect, getMe);

// Admin only route (for testing role-based auth)
router.get('/admin', protect, authorize('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome Admin! You have access to this protected resource.',
        user: req.user,
    });
});

// Moderator and Admin route (for testing multiple roles)
router.get('/moderator', protect, authorize('moderator', 'admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome! You have moderator or admin access.',
        user: req.user,
    });
});

module.exports = router;
