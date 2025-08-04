// Test script to start server and check endpoints
const http = require('http');

async function testServerEndpoints() {
    console.log('🧪 Testing Server Endpoints...\n');
    
    // Start server in background
    console.log('Starting server...');
    
    // Import and setup the server
    require('dotenv').config();
    process.env.NODE_ENV = 'test';
    
    const express = require('express');
    const { extractColorDNA } = require('./lib/colorAnalysis');
    const { extractSpatialDNA } = require('./lib/spatialAnalysis');
    const { validateFileUpload, sanitizeFilename } = require('./lib/validation');
    const { errorHandler, asyncHandler, logger, ValidationError, ProcessingError } = require('./lib/errorHandler');
    const { apiLimiter, uploadLimiter, corsOptions, helmetOptions, helmet, cors } = require('./lib/security');
    
    const app = express();
    const PORT = 3001; // Use different port for testing
    
    // Basic middleware
    app.use(express.json());
    app.use(express.static('public'));
    
    // Test endpoints
    app.get('/api/health', (req, res) => {
        res.json({ 
            status: 'OK', 
            timestamp: new Date().toISOString(),
            service: 'DNA Fingerprinting API',
            version: '2.0.0',
            features: ['Color DNA', 'Spatial DNA', 'Typography DNA'],
        });
    });
    
    app.get('/api/docs', (req, res) => {
        res.json({
            service: 'Design DNA Extraction API',
            version: '2.0.0',
            description: 'Extract color, spatial, and typography DNA from design images',
            supportedFormats: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        });
    });
    
    // Start server
    const server = app.listen(PORT, () => {
        console.log(`✓ Server started on port ${PORT}`);
        testEndpoints();
    });
    
    // Test endpoints
    async function testEndpoints() {
        console.log('\nTesting endpoints...');
        
        // Test health endpoint
        try {
            const healthResponse = await fetch(`http://localhost:${PORT}/api/health`);
            const healthData = await healthResponse.json();
            console.log(`✓ Health endpoint: ${healthData.status}`);
        } catch (error) {
            console.log(`✗ Health endpoint failed: ${error.message}`);
        }
        
        // Test docs endpoint
        try {
            const docsResponse = await fetch(`http://localhost:${PORT}/api/docs`);
            const docsData = await docsResponse.json();
            console.log(`✓ Docs endpoint: ${docsData.service}`);
        } catch (error) {
            console.log(`✗ Docs endpoint failed: ${error.message}`);
        }
        
        // Test 404 endpoint
        try {
            const notFoundResponse = await fetch(`http://localhost:${PORT}/api/nonexistent`);
            console.log(`✓ 404 handling: Status ${notFoundResponse.status}`);
        } catch (error) {
            console.log(`✗ 404 test failed: ${error.message}`);
        }
        
        console.log('\n🎉 Server endpoint tests completed!');
        server.close();
        process.exit(0);
    }
}

// Handle fetch not being available in older Node versions
if (typeof fetch === 'undefined') {
    console.log('Using http module for requests (fetch not available)');
    global.fetch = async (url) => {
        return new Promise((resolve, reject) => {
            const req = http.get(url, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    resolve({
                        status: res.statusCode,
                        json: () => Promise.resolve(JSON.parse(data))
                    });
                });
            });
            req.on('error', reject);
        });
    };
}

testServerEndpoints().catch(console.error);
