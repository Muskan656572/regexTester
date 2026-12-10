const jwt = require('jsonwebtoken');
const User = require('../models/user');
const mongoose = require('mongoose');

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from request header
        const token = req.header('Authorization');

        if (!token) {
            return res.status(401).json({
                message: 'Access denied. No token provided!'
            });
        }


        // Check Bearer format
        if (!token.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Invalid token format!'
            });
        }

        // Extract actual token
        const parts = token.trim().split(/\s+/);

        if (parts.length !== 2 || !parts[1]) {
            return res.status(401).json({
                message: 'Invalid token format!'
            });
        }

        const actualToken = parts[1];

        // Verify JWT token
        const decoded = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        if (!mongoose.Types.ObjectId.isValid(decoded.userId))  {
            return res.status(401).json({
                message: 'Invalid token payload!'
            });
        }
        
        // Check if user still exists in database
        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: 'Account no longer exists. Please login again!'
            });
        }

        // Reject tokens issued before the password was changed
        if (user.passwordChangedAt && decoded.iat) {
            const passwordChangedTimestamp = Math.floor(
                user.passwordChangedAt.getTime() / 1000
            );

            if (decoded.iat < passwordChangedTimestamp) {
                return res.status(401).json({
                    message: 'Password changed. Please login again!'
                });
            }
        }
        // Store user information in request
        req.user = decoded;

        // Move to next middleware or controller
        next();

    } catch (error) {

        console.error('Authentication Error:', error);
        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError' ||
            error.name === 'NotBeforeError'
        ) {
            return res.status(401).json({
                message: 'Invalid or expired token!'
            });
        }

        // Handle other errors like database connection issues
        return res.status(500).json({
            message: 'Internal server error. Please try again later!'
        });
    }
};


module.exports = authMiddleware;
