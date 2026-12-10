
const {rateLimit} = require('express-rate-limit');

const createAuthLimiter = (limit, message) => {
    return rateLimit({
        windowMs: 15 * 60 * 1000,
        limit,
        message: {
            message
        },
        standardHeaders: 'draft-8',
        legacyHeaders: false
    });
};

const signupLimiter = createAuthLimiter(
    10,
    'Too many signup attempts. Please try again after 15 minutes!'
);

const loginLimiter = createAuthLimiter(
    10,
    'Too many login attempts. Please try again after 15 minutes!'
);

const forgotPasswordLimiter = createAuthLimiter(
    5,
    'Too many password reset requests. Please try again after 15 minutes!'
);

module.exports = {
    signupLimiter,
    loginLimiter,
    forgotPasswordLimiter
};
