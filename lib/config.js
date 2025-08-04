/**
 * Application configuration management
 */

const config = {
    // Server configuration
    server: {
        port: parseInt(process.env.PORT) || 3000,
        environment: process.env.NODE_ENV || 'development',
        version: '2.0.0'
    },
    
    // File upload configuration
    upload: {
        maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
        allowedMimeTypes: (process.env.ALLOWED_FORMATS || 'image/jpeg,image/png,image/gif,image/webp').split(','),
        tempDir: process.env.TEMP_DIR || './uploads'
    },
    
    // Rate limiting configuration
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW) || 15 * 60 * 1000, // 15 minutes
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX) || 100,
        uploadWindowMs: parseInt(process.env.UPLOAD_RATE_WINDOW) || 60 * 1000, // 1 minute
        maxUploads: parseInt(process.env.UPLOAD_RATE_MAX) || 5
    },
    
    // CORS configuration
    cors: {
        origin: process.env.CORS_ORIGIN || '*',
        credentials: process.env.CORS_CREDENTIALS === 'true'
    },
    
    // Logging configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        format: process.env.LOG_FORMAT || 'combined'
    },
    
    // Analysis configuration
    analysis: {
        timeout: parseInt(process.env.ANALYSIS_TIMEOUT) || 30000, // 30 seconds
        maxImageDimensions: {
            width: parseInt(process.env.MAX_IMAGE_WIDTH) || 2048,
            height: parseInt(process.env.MAX_IMAGE_HEIGHT) || 2048
        }
    },
    
    // Feature flags
    features: {
        enableComparison: process.env.ENABLE_COMPARISON !== 'false',
        enableExport: process.env.ENABLE_EXPORT !== 'false',
        enableVisualization: process.env.ENABLE_VISUALIZATION !== 'false',
        enableCache: process.env.ENABLE_CACHE === 'true'
    }
};

/**
 * Validates configuration on startup
 */
function validateConfig() {
    const errors = [];
    
    if (config.server.port < 1 || config.server.port > 65535) {
        errors.push('Invalid port number');
    }
    
    if (config.upload.maxFileSize < 1024) {
        errors.push('Max file size too small');
    }
    
    if (config.upload.allowedMimeTypes.length === 0) {
        errors.push('No allowed MIME types specified');
    }
    
    if (errors.length > 0) {
        throw new Error(`Configuration validation failed: ${errors.join(', ')}`);
    }
    
    return true;
}

/**
 * Gets configuration for a specific section
 */
function getConfig(section) {
    return section ? config[section] : config;
}

/**
 * Checks if a feature is enabled
 */
function isFeatureEnabled(feature) {
    return config.features[feature] === true;
}

module.exports = {
    config,
    validateConfig,
    getConfig,
    isFeatureEnabled
};
