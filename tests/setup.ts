// Global test setup file
// This file runs before all tests

// Increase timeout for integration tests
jest.setTimeout(10000);

// Suppress console errors during tests (optional - comment out to see errors)
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: any[]) => {
    // Only suppress expected test errors, let others through
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Not found') ||
       args[0].includes('Validation failed') ||
       args[0].includes('Invalid UUID'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});
