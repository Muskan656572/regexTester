const jwt = require('jsonwebtoken');


const authMiddleware = (req, res, next) => {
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
        const actualToken = token.split(' ')[1];

        // Verify JWT token
        const decoded = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        // Store user information in request
        req.user = decoded;

        // Move to next middleware or controller
        next();

        


    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token!'
        });
    }
};


module.exports = authMiddleware;
