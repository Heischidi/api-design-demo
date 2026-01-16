const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const globalErrorHandler = require('./middleware/error');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());

// Serve Static Frontend
app.use(express.static('public'));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api', limiter);

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Body Parser
app.use(express.json({ limit: '10kb' }));

// Routes
app.use('/api/v1/auth', authRoutes);

// 404 Handler
// 404 Handler
app.use((req, res, next) => {
    const err = new Error(`Can't find ${req.originalUrl} on this server!`);
    err.statusCode = 404;
    err.status = 'fail';
    next(err);
});

// Global Error Handler
app.use(globalErrorHandler);

module.exports = app;
