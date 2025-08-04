const request = require('supertest');
const path = require('path');
const fs = require('fs');

// Mock the server for testing
let app;

beforeAll(() => {
    // Import server after setting test environment
    process.env.NODE_ENV = 'test';
    app = require('../server');
});

describe('DNA Fingerprinting API', () => {
    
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
        const testImagePath = path.join(__dirname, 'fixtures', 'test-image.png');
        
        beforeAll(() => {
            // Create test fixtures directory and a simple test image if it doesn't exist
            const fixturesDir = path.join(__dirname, 'fixtures');
            if (!fs.existsSync(fixturesDir)) {
                fs.mkdirSync(fixturesDir, { recursive: true });
            }
            
            // Create a simple 1x1 PNG for testing (minimal valid PNG)
            if (!fs.existsSync(testImagePath)) {
                const simpleImage = Buffer.from([
                    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
                    0x00, 0x00, 0x00, 0x0D, // IHDR chunk length
                    0x49, 0x48, 0x44, 0x52, // IHDR
                    0x00, 0x00, 0x00, 0x01, // width: 1
                    0x00, 0x00, 0x00, 0x01, // height: 1
                    0x08, 0x02, 0x00, 0x00, 0x00, // bit depth: 8, color type: 2 (RGB), compression: 0, filter: 0, interlace: 0
                    0x90, 0x77, 0x53, 0xDE, // CRC
                    0x00, 0x00, 0x00, 0x0C, // IDAT chunk length
                    0x49, 0x44, 0x41, 0x54, // IDAT
                    0x08, 0x99, 0x01, 0x01, 0x00, 0x00, 0x00, 0xFF, 0xFF, 0x00, 0x00, 0x00, // compressed data
                    0x02, 0x00, 0x01, // checksum
                    0x00, 0x00, 0x00, 0x00, // IEND chunk length
                    0x49, 0x45, 0x4E, 0x44, // IEND
                    0xAE, 0x42, 0x60, 0x82  // CRC
                ]);
                fs.writeFileSync(testImagePath, simpleImage);
            }
        });

        it('should extract DNA from valid image', async () => {
            const response = await request(app)
                .post('/api/extract')
                .attach('image', testImagePath)
                .expect(200);
            
            expect(response.body).toHaveProperty('success', true);
            expect(response.body).toHaveProperty('designDNA');
            
            const { designDNA } = response.body;
            expect(designDNA).toHaveProperty('metadata');
            expect(designDNA).toHaveProperty('colorDNA');
            expect(designDNA).toHaveProperty('spatialDNA');
            expect(designDNA).toHaveProperty('typographyDNA');
            expect(designDNA).toHaveProperty('summary');
            
            // Check metadata structure
            expect(designDNA.metadata).toHaveProperty('filename');
            expect(designDNA.metadata).toHaveProperty('filesize');
            expect(designDNA.metadata).toHaveProperty('dimensions');
            expect(designDNA.metadata).toHaveProperty('processingTime');
            
            // Check colorDNA structure
            expect(designDNA.colorDNA).toHaveProperty('primary');
            expect(designDNA.colorDNA).toHaveProperty('palette');
            expect(designDNA.colorDNA.primary).toHaveProperty('hex');
            expect(designDNA.colorDNA.primary).toHaveProperty('hsl');
            
            // Check spatialDNA structure
            expect(designDNA.spatialDNA).toHaveProperty('whitespaceDistribution');
            expect(designDNA.spatialDNA).toHaveProperty('contentAspectRatio');
            expect(designDNA.spatialDNA).toHaveProperty('usesGoldenRatio');
            
            // Check typographyDNA structure
            expect(designDNA.typographyDNA).toHaveProperty('fontPairing');
            expect(designDNA.typographyDNA).toHaveProperty('sizeHierarchy');
            expect(designDNA.typographyDNA).toHaveProperty('style');
        });

        it('should return 400 for missing file', async () => {
            const response = await request(app)
                .post('/api/extract')
                .expect(400);
            
            expect(response.body).toHaveProperty('error', 'No image file provided');
        });

        it('should return 400 for non-image file', async () => {
            const textFile = Buffer.from('This is not an image');
            
            const response = await request(app)
                .post('/api/extract')
                .attach('image', textFile, 'test.txt')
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

describe('Typography DNA', () => {
    // Test the typography matching logic
    const { getTypographyDNA } = require('../server');
    
    it('should match minimalist style', () => {
        const result = getTypographyDNA('modern-minimal-design.png');
        expect(result.style).toBe('minimalist');
        expect(result.fontPairing.heading).toContain('Inter');
    });
    
    it('should match traditional style', () => {
        const result = getTypographyDNA('formal-document.pdf');
        expect(result.style).toBe('traditional');
        expect(result.fontPairing.heading).toContain('Georgia');
    });
    
    it('should match creative style', () => {
        const result = getTypographyDNA('vibrant-art-design.jpg');
        expect(result.style).toBe('creative');
        expect(result.fontPairing.heading).toContain('Poppins');
    });
    
    it('should fallback to default style', () => {
        const result = getTypographyDNA('unknown-file.xyz');
        expect(result.style).toBe('default');
        expect(result.fontPairing.heading).toContain('System UI');
    });
});
