/**
 * Centralized error handling utilities
 */

class AppError extends Error {
    constructor(message, statusCode = 500, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.timestamp = new Date().toISOString();
        
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends AppError {
    constructor(message, errors = []) {
        super(message, 400);
        this.errors = errors;
    }
}

class ProcessingError extends AppError {
    constructor(message, originalError = null) {
        super(message, 500);
        this.originalError = originalError;
    }
}

/**
 * Centralized error handler middleware
 */
function errorHandler(error, req, res, next) {
    let { statusCode = 500, message } = error;
    
    // Log error details
    console.error(`[${new Date().toISOString()}] Error:`, {
        message: error.message,
        stack: error.stack,
        url: req.url,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent')
    });
    
    // Handle specific error types
    if (error.name === 'MulterError') {
        if (error.code === 'LIMIT_FILE_SIZE') {
            statusCode = 400;
            message = 'File too large. Maximum size is 10MB';
        } else {
            statusCode = 400;
            message = 'File upload error';
        }
    }
    
    // Don't leak error details in production
    const response = {
        error: message,
        timestamp: new Date().toISOString(),
        path: req.originalUrl
    };
    
    if (process.env.NODE_ENV === 'development') {
        response.stack = error.stack;
        response.details = error.originalError?.message;
    }
    
    if (error instanceof ValidationError) {
        response.errors = error.errors;
    }
    
    res.status(statusCode).json(response);
}

/**
 * Async wrapper to catch errors in async routes
 */
function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

/**
 * Simple logging utility
 */
const logger = {
    info: (message, data = {}) => {
        console.log(`[${new Date().toISOString()}] INFO: ${message}`, data);
    },
    error: (message, error = {}) => {
        console.error(`[${new Date().toISOString()}] ERROR: ${message}`, error);
    },
    warn: (message, data = {}) => {
        console.warn(`[${new Date().toISOString()}] WARN: ${message}`, data);
    }
};

module.exports = {
    AppError,
    ValidationError,
    ProcessingError,
    errorHandler,
    asyncHandler,
    logger
};
