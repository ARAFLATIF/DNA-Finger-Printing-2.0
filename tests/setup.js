// Jest setup file
process.env.NODE_ENV = 'test';

// Suppress console.log during tests (but keep errors)
const originalConsoleLog = console.log;
console.log = (...args) => {
    if (process.env.VERBOSE_TESTS) {
        originalConsoleLog(...args);
    }
};

// Keep error logging
const originalConsoleError = console.error;
console.error = (...args) => {
    originalConsoleError(...args);
};
