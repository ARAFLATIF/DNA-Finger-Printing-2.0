/**
 * Security and rate limiting configuration
 */

const rateLimit = require('express-rate-limit');

// For now, create a simple implementation since helmet and cors are optional
const helmet = require('helmet');
const cors = require('cors');

/**
 * Rate limiting configuration
 */
const createRateLimiter = (windowMs = 15 * 60 * 1000, max = 100) => {
    return rateLimit({
        windowMs, // 15 minutes default
        max, // limit each IP to max requests per windowMs
        message: {
            error: 'Too many requests from this IP',
            retryAfter: Math.ceil(windowMs / 1000)
        },
        standardHeaders: true,
        legacyHeaders: false,
    });
};

/**
 * API-specific rate limiter (stricter for file uploads)
 */
const apiLimiter = createRateLimiter(15 * 60 * 1000, 20); // 20 requests per 15 minutes
const uploadLimiter = createRateLimiter(60 * 1000, 5); // 5 uploads per minute

/**
 * CORS configuration
 */
const corsOptions = {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false
};

/**
 * Helmet security configuration
 */
const helmetOptions = {
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://unpkg.com"],
            scriptSrc: ["'self'", "https://unpkg.com"],
            imgSrc: ["'self'", "data:", "blob:"],
            connectSrc: ["'self'"]
        }
    },
    crossOriginEmbedderPolicy: false
};

module.exports = {
    createRateLimiter,
    apiLimiter,
    uploadLimiter,
    corsOptions,
    helmetOptions,
    helmet,
    cors
};
