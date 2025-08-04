const request = require('supertest');
const path = require('path');
const fs = require('fs');

// Simple test to check if server starts
describe('DNA Fingerprinting API - Basic Tests', () => {
    let app;
    
    beforeAll(async () => {
        // Set test environment
        process.env.NODE_ENV = 'test';
        
        // Import the app after setting environment
        try {
            // Start server in test mode
            app = require('../server');
            
            // Wait a moment for server to initialize
            await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (error) {
            console.error('Failed to start server for testing:', error);
            throw error;
        }
    });

    describe('GET /api/health', () => {
        it('should return service health status', async () => {
            const response = await request(app)
                .get('/api/health')
                .expect(200);
            
            expect(response.body).toHaveProperty('status', 'OK');
            expect(response.body).toHaveProperty('service', 'DNA Fingerprinting API');
            expect(response.body).toHaveProperty('version', '2.0.0');
            expect(response.body).toHaveProperty('features');
            expect(response.body.features).toContain('Color DNA');
            expect(response.body.features).toContain('Spatial DNA');
            expect(response.body.features).toContain('Typography DNA');
        });
    });

    describe('GET /api/docs', () => {
        it('should return API documentation', async () => {
            const response = await request(app)
                .get('/api/docs')
                .expect(200);
            
            expect(response.body).toHaveProperty('service', 'Design DNA Extraction API');
            expect(response.body).toHaveProperty('version', '2.0.0');
            expect(response.body).toHaveProperty('endpoints');
            expect(response.body).toHaveProperty('supportedFormats');
            expect(response.body.supportedFormats).toContain('image/jpeg');
            expect(response.body.supportedFormats).toContain('image/png');
        });
    });

    describe('POST /api/extract', () => {
        it('should return 400 for missing file', async () => {
            const response = await request(app)
                .post('/api/extract')
                .expect(400);
            
            expect(response.body).toHaveProperty('error');
        });

        it('should return 400 for non-image file', async () => {
            const response = await request(app)
                .post('/api/extract')
                .attach('image', Buffer.from('This is not an image'), 'test.txt')
                .expect(400);
            
            expect(response.body).toHaveProperty('error');
        });
    });

    describe('GET /api/nonexistent', () => {
        it('should return 404 for unknown API routes', async () => {
            const response = await request(app)
                .get('/api/nonexistent')
                .expect(404);
            
            expect(response.body).toHaveProperty('error', 'API endpoint not found');
            expect(response.body).toHaveProperty('availableEndpoints');
        });
    });
});
