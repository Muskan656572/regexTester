const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const transporter = require('../config/email');
const Pattern = require('../models/pattern');
const mongoose = require('mongoose');

// Signup Controller
const signup = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all fields!'
            });
        }
        if (
            typeof name !== 'string' ||
            typeof email !== 'string'
        ) {
            return res.status(400).json({
                message: 'Invalid name or email format!'
            });
        }
        if (typeof password !== 'string') {
            return res.status(400).json({
                message: 'Invalid password format!'
            });
        }
        const normalizedName = name.trim();

        if (normalizedName.length < 2) {
            return res.status(400).json({
                message: 'Name must be at least 2 characters long!'
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address!'
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long!'
            });
        }

        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Password must not exceed 72 bytes!'
            });
        }
        // Check if user already exists
        const existingUser = await User.findOne({ 
            
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists!'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            message: 'User registered successfully!'
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};

// Login Controller
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (typeof email !== 'string') {
            return res.status(400).json({
                message: 'Invalid email format!'
            });
        }
        const normalizedEmail = email?.trim().toLowerCase();

        // Check required fields
        if (!normalizedEmail || !password) {
            return res.status(400).json({
                message: 'Please enter email and password!'
            });
        }
        if (typeof password !== 'string') {
            return res.status(400).json({
                message: 'Invalid password format!'
            });
        }
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Invalid email or password!'
            });
        }
        // Find user by email
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid email or password!'
            });
        }
        if (typeof password !== 'string') {
            return res.status(400).json({
                message: 'Invalid password format!'
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Invalid email or password!'
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Send response
        return res.status(200).json({
            message: 'Login successful!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        next(error); // Pass the error to the error handling middleware
        }
    
};



const forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (typeof email !== 'string') {
            return res.status(400).json({
                message: 'Invalid email format!'
            });
        }
        const normalizedEmail = email?.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address!'
            });
        }
        // Check if email is provided
        if (!normalizedEmail) {
            return res.status(400).json({
                message: 'Please enter your email!'
            });
        }

        // Find user by email
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(200).json({
                message: 'If an account exists with this email, a password reset link will be sent.'
            });
        }


        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');

        // Hash token before storing in database
        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        // Set token expiry (15 minutes)
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

        await user.save();


        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: 'Regex Tester - Password Reset',
                html: `
                    <h2>Password Reset Request</h2>
                    <p>You requested to reset your password.</p>
                    <p>Click the link below to reset your password:</p>
                    <a href="${resetUrl}">Reset Password</a>
                    <p>This link will expire in 15 minutes.</p>
                `
            });

        } catch (emailError) {
            // Clear reset token if email sending fails
            user.resetPasswordToken = null;
            user.resetPasswordExpire = null;

            await user.save();

            console.error('Password Reset Email Error:', emailError);

            return res.status(500).json({
                message: 'Unable to send password reset email. Please try again later.'
            });
        }

        return res.status(200).json({
            message: 'If an account exists with this email, a password reset link will be sent.'
        });



    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};

const resetPassword = async (req, res, next) => {
    try {
        const { token, newPassword } = req.body;
        if (!token || !newPassword) {
            return res.status(400).json({
                message: 'Token and new password are required!'
            });
        }

        if (typeof token !== 'string') {
            return res.status(400).json({
                message: 'Invalid reset token!'
            });
        }

        if (!/^[a-f0-9]{64}$/i.test(token)) {
            return res.status(400).json({
                message: 'Invalid or expired reset token!'
            });
        }
        if (typeof newPassword !== 'string') {
            return res.status(400).json({
                message: 'Invalid password format!'
            });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long!'
            });
        }
        if (Buffer.byteLength(newPassword, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Password must not exceed 72 bytes!'
            });
        }
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');
        
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid or expired reset token!'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.passwordChangedAt = Date.now();

        user.resetPasswordToken = null;
        user.resetPasswordExpire = null;

        await user.save();

        return res.status(200).json({
            message: 'Password reset successful! You can now login with your new password.'
        });


    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};


// Delete Account Controller
const deleteAccount = async (req, res, next) => {
    let session;

    try {
        session = await mongoose.startSession();
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: 'Please enter your password to delete account!'
            });
        }
        if (typeof password !== 'string') {
            return res.status(400).json({
                message: 'Invalid password format!'
            });
        }

        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Invalid password!'
            });
        }
        const user = await User.findById(req.user.userId).session(session);

        if (!user) {
            return res.status(404).json({
                message: 'User not found!'
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Incorrect password!'
            });
        }

        // Delete user and saved patterns together
        await session.withTransaction(async () => {
            await Pattern.deleteMany({
                user: user._id
            }).session(session);

            await User.deleteOne({
                _id: user._id
            }).session(session);
        });

        return res.status(200).json({
            message: 'Account and all saved patterns deleted successfully!'
        });

    } catch (error) {
        console.error('Delete Account Error:', error);

        next(error); // Pass the error to the error handling middleware

    } finally {
        if (session) {
            await session.endSession();
        }
    }

};

module.exports = { signup, login, forgotPassword, resetPassword, deleteAccount };