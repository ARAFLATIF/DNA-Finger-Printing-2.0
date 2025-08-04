// Simple test script to verify modules load correctly
console.log('Testing module loading...');

try {
    const { extractColorDNA } = require('./lib/colorAnalysis');
    console.log('✓ Color analysis module loaded');
} catch (error) {
    console.log('✗ Color analysis module failed:', error.message);
}

try {
    const { extractSpatialDNA } = require('./lib/spatialAnalysis');
    console.log('✓ Spatial analysis module loaded');
} catch (error) {
    console.log('✗ Spatial analysis module failed:', error.message);
}

try {
    const { validateFileUpload } = require('./lib/validation');
    console.log('✓ Validation module loaded');
} catch (error) {
    console.log('✗ Validation module failed:', error.message);
}

try {
    const { errorHandler } = require('./lib/errorHandler');
    console.log('✓ Error handler module loaded');
} catch (error) {
    console.log('✗ Error handler module failed:', error.message);
}

try {
    const { helmet, cors } = require('./lib/security');
    console.log('✓ Security module loaded');
} catch (error) {
    console.log('✗ Security module failed:', error.message);
}

try {
    const express = require('express');
    console.log('✓ Express loaded');
} catch (error) {
    console.log('✗ Express failed:', error.message);
}

try {
    const sharp = require('sharp');
    console.log('✓ Sharp loaded');
} catch (error) {
    console.log('✗ Sharp failed:', error.message);
}

try {
    const Vibrant = require('node-vibrant');
    console.log('✓ Node-vibrant loaded');
} catch (error) {
    console.log('✗ Node-vibrant failed:', error.message);
}

console.log('Module loading test completed!');
process.exit(0);
