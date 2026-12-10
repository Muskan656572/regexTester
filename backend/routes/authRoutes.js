const express = require('express');
const router = express.Router();

const { signup, login, forgotPassword, resetPassword, deleteAccount } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const {
    signupLimiter,
    loginLimiter,
    forgotPasswordLimiter
} = require('../middleware/rateLimiter');
// Signup Route
router.post('/signup', signupLimiter, signup);
router.post('/login', loginLimiter, login);
router.post('/forgot-password', forgotPasswordLimiter, forgotPassword);
router.post('/reset-password', resetPassword);
router.delete('/delete-account', authMiddleware, deleteAccount);

module.exports = router;