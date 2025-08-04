/**
 * Performance optimization utilities
 */

/**
 * Image optimization settings for Sharp
 */
const imageOptimizations = {
    // Resize large images to reasonable dimensions for analysis
    maxDimensions: {
        width: 2048,
        height: 2048
    },
    
    // Quality settings for different formats
    quality: {
        jpeg: 85,
        png: 90,
        webp: 80
    },
    
    // Memory limits
    memory: {
        maxBuffer: 50 * 1024 * 1024 // 50MB max buffer
    }
};

/**
 * Optimizes image for analysis while preserving quality
 * @param {Buffer} imageBuffer - Original image buffer
 * @returns {Promise<Buffer>} Optimized image buffer
 */
async function optimizeImageForAnalysis(imageBuffer) {
    const sharp = require('sharp');
    
    try {
        const image = sharp(imageBuffer);
        const metadata = await image.metadata();
        
        // Check if resizing is needed
        const needsResize = metadata.width > imageOptimizations.maxDimensions.width || 
                           metadata.height > imageOptimizations.maxDimensions.height;
        
        if (needsResize) {
            return await image
                .resize(
                    imageOptimizations.maxDimensions.width,
                    imageOptimizations.maxDimensions.height,
                    { 
                        fit: 'inside',
                        withoutEnlargement: true
                    }
                )
                .toBuffer();
        }
        
        return imageBuffer;
        
    } catch (error) {
        // If optimization fails, return original buffer
        console.warn('Image optimization failed, using original:', error.message);
        return imageBuffer;
    }
}

/**
 * Memory usage monitoring
 */
function logMemoryUsage() {
    const used = process.memoryUsage();
    const formatMB = (bytes) => Math.round(bytes / 1024 / 1024 * 100) / 100;
    
    return {
        rss: formatMB(used.rss),
        heapTotal: formatMB(used.heapTotal),
        heapUsed: formatMB(used.heapUsed),
        external: formatMB(used.external)
    };
}

/**
 * Cleanup function for long-running processes
 */
function cleanup() {
    if (global.gc) {
        global.gc();
    }
}

/**
 * Request timeout wrapper
 */
function withTimeout(promise, timeoutMs = 30000) {
    return Promise.race([
        promise,
        new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Operation timeout')), timeoutMs)
        )
    ]);
}

module.exports = {
    imageOptimizations,
    optimizeImageForAnalysis,
    logMemoryUsage,
    cleanup,
    withTimeout
};
