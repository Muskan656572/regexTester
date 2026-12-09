const express = require('express');
const router = express.Router();

const { signup, login, forgotPassword, resetPassword, deleteAccount } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
// Signup Route
router.post('/signup', signup);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.delete('/delete-account', authMiddleware, deleteAccount);

module.exports = router;