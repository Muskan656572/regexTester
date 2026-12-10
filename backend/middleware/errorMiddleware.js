
const errorMiddleware = (err, req, res, next) => {
    console.error('Server Error:', err);

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.status || err.statusCode || (err.name === 'ValidationError' ? 400 : 500);

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? 'Internal server error. Please try again later!'
            : err.message
    });
};

module.exports = errorMiddleware;
