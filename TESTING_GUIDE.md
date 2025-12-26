# Testing Guide - Todo REST API

## Quick Start

### Install Dependencies (if not already installed)
```bash
npm install
```

### Run All Tests
```bash
npm test
```

### Expected Output
You should see output similar to:
```
PASS tests/unit/todo.service.test.ts
PASS tests/integration/todo.routes.test.ts

Test Suites: 2 passed, 2 total
Tests:       95 passed, 95 total
Snapshots:   0 total
Time:        X.XXXs
```

## Test Files Created

### 1. Jest Configuration
- **File**: `/Users/ishan/projects/devteam-test/jest.config.js`
- **Purpose**: Jest test runner configuration with TypeScript support
- **Features**:
  - ts-jest preset for TypeScript
  - 80% coverage thresholds
  - Mock clearing between tests
  - Setup file integration

### 2. Integration Tests
- **File**: `/Users/ishan/projects/devteam-test/tests/integration/todo.routes.test.ts`
- **Test Count**: 50+ integration tests
- **Coverage**: All REST API endpoints (GET, POST, PUT, PATCH, DELETE)
- **Features**:
  - Tests with Supertest for HTTP requests
  - Validates request/response format
  - Tests error scenarios (404, 400)
  - Validates input validation
  - Tests edge cases and concurrent requests

### 3. Unit Tests
- **File**: `/Users/ishan/projects/devteam-test/tests/unit/todo.service.test.ts`
- **Test Count**: 45+ unit tests
- **Coverage**: All TodoService methods
- **Features**:
  - Mocked repository dependencies
  - Tests business logic in isolation
  - Validates error handling
  - Tests NotFoundError scenarios
  - Verifies repository interactions

### 4. Test Setup Files
- **setup.ts**: Global test configuration
- **helpers/test-utils.ts**: Reusable test utilities and mock data generators
- **tsconfig.json**: TypeScript configuration for tests

### 5. Documentation
- **tests/README.md**: Comprehensive test suite documentation
- **tests/TEST_COVERAGE.md**: Detailed coverage breakdown
- **TESTING_GUIDE.md**: This file - quick start guide

## Running Different Test Scenarios

### Run with Coverage Report
```bash
npm test -- --coverage
```
This generates a detailed coverage report in the `coverage/` directory.

### Run in Watch Mode
```bash
npm run test:watch
```
Automatically re-runs tests when files change.

### Run Specific Test File
```bash
# Integration tests only
npm test -- todo.routes.test.ts

# Unit tests only
npm test -- todo.service.test.ts
```

### Run Specific Test Suite
```bash
# Test specific endpoints
npm test -- -t "POST /api/todos"
npm test -- -t "GET /api/todos"

# Test specific service methods
npm test -- -t "getAllTodos"
npm test -- -t "createTodo"
```

### Run Single Test
```bash
npm test -- -t "should create a new todo with all fields"
```

## Understanding Test Results

### Success Example
```
✓ should create a new todo with all fields (25ms)
✓ should return 404 for non-existent todo (15ms)
```

### Failure Example
```
✕ should create a new todo (25ms)

Expected: 201
Received: 400
```

## Coverage Reports

### View Coverage in Terminal
```bash
npm test -- --coverage
```

### View Coverage in Browser
```bash
npm test -- --coverage
open coverage/lcov-report/index.html
```

## Test Structure

### Integration Test Pattern
```typescript
describe('POST /api/todos', () => {
  it('should create a new todo', async () => {
    const response = await request(app)
      .post('/api/todos')
      .send({ title: 'Test', description: 'Test' })
      .expect(201);

    expect(response.body.success).toBe(true);
  });
});
```

### Unit Test Pattern
```typescript
describe('createTodo', () => {
  it('should create a todo', async () => {
    const mockTodo = createMockTodo();
    mockRepository.create.mockResolvedValue(mockTodo);

    const result = await todoService.createTodo(createDto);

    expect(result).toEqual(mockTodo);
    expect(mockRepository.create).toHaveBeenCalledWith(createDto);
  });
});
```

## Test Coverage Summary

### What's Tested

#### API Endpoints (Integration)
- ✓ POST /api/todos - Create todos
- ✓ GET /api/todos - Get all todos
- ✓ GET /api/todos/:id - Get todo by ID
- ✓ PUT /api/todos/:id - Full update
- ✓ PATCH /api/todos/:id - Partial update
- ✓ DELETE /api/todos/:id - Delete todo

#### Service Methods (Unit)
- ✓ getAllTodos()
- ✓ getTodoById()
- ✓ createTodo()
- ✓ updateTodo()
- ✓ patchTodo()
- ✓ deleteTodo()

#### Error Scenarios
- ✓ 404 Not Found errors
- ✓ 400 Validation errors
- ✓ Invalid UUID handling
- ✓ Missing required fields
- ✓ Invalid data types
- ✓ Field length limits

#### Edge Cases
- ✓ Empty data sets
- ✓ Null values
- ✓ Maximum field lengths
- ✓ Concurrent requests
- ✓ Sequential operations

## Troubleshooting

### Tests Failing?
1. Ensure all dependencies are installed: `npm install`
2. Check TypeScript compilation: `npm run build`
3. Run tests with verbose output: `npm test -- --verbose`

### Coverage Too Low?
1. Check which files aren't covered: `npm test -- --coverage`
2. Review the coverage report: `open coverage/lcov-report/index.html`
3. Add tests for uncovered code paths

### TypeScript Errors?
1. Verify TypeScript configuration: Check `tsconfig.json`
2. Ensure test types are installed: `@types/jest`, `@types/supertest`
3. Run TypeScript compiler: `npx tsc --noEmit`

## Best Practices

1. **Run tests before committing**: `npm test`
2. **Keep tests isolated**: Each test should be independent
3. **Use descriptive names**: Test names should describe what they test
4. **Test edge cases**: Don't just test happy paths
5. **Mock external dependencies**: Unit tests should not depend on external services
6. **Keep tests fast**: Integration tests should complete in seconds
7. **Maintain coverage**: Keep above 80% threshold

## Next Steps

1. Run the test suite: `npm test`
2. Review test coverage: `npm test -- --coverage`
3. Read the test files to understand patterns
4. Add new tests as you add features
5. Keep tests updated as code changes

## Additional Resources

- Jest Documentation: https://jestjs.io/
- Supertest Documentation: https://github.com/ladjs/supertest
- Testing Best Practices: See `tests/README.md`
