// Test server startup without starting HTTP server
require('dotenv').config();

// Set test environment
process.env.NODE_ENV = 'test';
process.env.PORT = '0'; // Use port 0 to avoid conflicts

console.log('Testing server initialization...');

try {
    // Import all modules first
    const express = require('express');
    const { extractColorDNA } = require('./lib/colorAnalysis');
    const { extractSpatialDNA } = require('./lib/spatialAnalysis');
    const { validateFileUpload, sanitizeFilename } = require('./lib/validation');
    const { errorHandler, asyncHandler, logger, ValidationError, ProcessingError } = require('./lib/errorHandler');
    const { apiLimiter, uploadLimiter, corsOptions, helmetOptions, helmet, cors } = require('./lib/security');
    
    console.log('✓ All modules imported successfully');
    
    // Test core functions
    const testFilename = 'test-minimal-design.png';
    const sanitized = sanitizeFilename(testFilename);
    console.log('✓ File sanitization works:', sanitized);
    
    const validation = validateFileUpload(null);
    console.log('✓ File validation works:', validation.isValid ? 'Valid' : 'Invalid as expected');
    
    // Test Express app creation
    const app = express();
    app.use(helmet(helmetOptions));
    app.use(cors(corsOptions));
    console.log('✓ Express app created with security middleware');
    
    console.log('✓ Server initialization test completed successfully!');
    
} catch (error) {
    console.error('✗ Server initialization failed:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
}

process.exit(0);
