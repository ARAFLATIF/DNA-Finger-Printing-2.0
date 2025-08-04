/**
 * Input validation utilities
 */

/**
 * Validates file upload parameters
 * @param {Object} file - Multer file object
 * @returns {Object} Validation result
 */
function validateFileUpload(file) {
    const errors = [];
    
    if (!file) {
        errors.push('No file provided');
        return { isValid: false, errors };
    }
    
    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
        errors.push(`File too large. Maximum size is ${maxSize / (1024 * 1024)}MB`);
    }
    
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
        errors.push(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`);
    }
    
    // Check filename for potential security issues
    if (file.originalname.includes('..') || file.originalname.includes('/') || file.originalname.includes('\\')) {
        errors.push('Invalid filename detected');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Sanitizes filename for safe processing
 * @param {string} filename - Original filename
 * @returns {string} Sanitized filename
 */
function sanitizeFilename(filename) {
    return filename
        .replace(/[^a-zA-Z0-9.-]/g, '_')
        .toLowerCase()
        .substring(0, 100); // Limit length
}

/**
 * Validates API parameters
 * @param {Object} params - Request parameters
 * @returns {Object} Validation result
 */
function validateApiParams(params) {
    const errors = [];
    
    // Add specific parameter validations as needed
    // Example: if extracting DNA comparison parameters
    
    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    validateFileUpload,
    sanitizeFilename,
    validateApiParams
};
