const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const transporter = require('../config/email');
const Pattern = require('../models/pattern');
const mongoose = require('mongoose');

// Signup Controller
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all fields!'
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long!'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists!'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            message: 'User registered successfully!'
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Login Controller
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Please enter email and password!'
            });
        }
        
        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid email or password!'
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
            return res.status(500).json({
                message: 'Server error',
                error: error.message
            });
        }
    
};



const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if email is provided
        if (!email) {
            return res.status(400).json({
                message: 'Please enter your email!'
            });
        }

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: 'User not found!'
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

        return res.status(200).json({
            message: 'Password reset link sent to your email!'
        });



    } catch (error) {
        return res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;
        if (!token || !newPassword) {
            return res.status(400).json({
                message: 'Token and new password are required!'
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long!'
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

        user.resetPasswordToken = null;
        user.resetPasswordExpire = null;

        await user.save();

        return res.status(200).json({
            message: 'Password reset successful! You can now login with your new password.'
        });


    } catch (error) {
        return res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};


// Delete Account Controller
const deleteAccount = async (req, res) => {
    let session;

    try {
        session = await mongoose.startSession();
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: 'Please enter your password to delete account!'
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

        return res.status(500).json({
            message: 'Unable to delete account. Please try again!'
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }

};

module.exports = { signup, login, forgotPassword, resetPassword, deleteAccount };