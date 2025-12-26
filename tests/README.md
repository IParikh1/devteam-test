# Test Suite Documentation

This directory contains comprehensive tests for the Todo REST API.

## Test Structure

```
tests/
├── integration/           # Integration tests using Supertest
│   └── todo.routes.test.ts
├── unit/                  # Unit tests with mocked dependencies
│   └── todo.service.test.ts
├── helpers/               # Test utilities and helper functions
│   └── test-utils.ts
├── setup.ts              # Global test setup
└── README.md             # This file
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run with coverage report
```bash
npm test -- --coverage
```

### Run specific test file
```bash
npm test -- todo.service.test.ts
npm test -- todo.routes.test.ts
```

### Run specific test suite
```bash
npm test -- -t "TodoService"
npm test -- -t "POST /api/todos"
```

## Test Coverage

The test suite includes:

### Integration Tests (todo.routes.test.ts)
- **POST /api/todos**: Create todo with validation
- **GET /api/todos**: Retrieve all todos
- **GET /api/todos/:id**: Retrieve single todo by ID
- **PUT /api/todos/:id**: Full update of todo
- **PATCH /api/todos/:id**: Partial update of todo
- **DELETE /api/todos/:id**: Delete todo
- Edge cases and error scenarios
- Request validation
- Invalid UUID handling
- Not found errors
- Concurrent requests

### Unit Tests (todo.service.test.ts)
- All service methods with mocked repository
- Success and failure scenarios
- Error propagation
- NotFoundError handling
- Repository method call verification
- Input data integrity

## Coverage Thresholds

Minimum coverage requirements (configured in jest.config.js):
- Branches: 80%
- Functions: 80%
- Lines: 80%
- Statements: 80%

## Test Utilities

The `tests/helpers/test-utils.ts` file provides:
- `createMockTodo()`: Generate mock Todo objects
- `createValidTodoDto()`: Generate valid DTOs
- `createMockTodos()`: Generate arrays of mock todos
- `VALID_UUID`: Pre-defined valid UUID for testing
- `INVALID_UUID`: Pre-defined invalid UUID for testing
- `sleep()`: Async sleep utility

## Writing New Tests

### Integration Test Example
```typescript
it('should create a new todo', async () => {
  const response = await request(app)
    .post('/api/todos')
    .send({ title: 'Test', description: 'Test' })
    .expect(201);

  expect(response.body.success).toBe(true);
});
```

### Unit Test Example
```typescript
it('should return all todos', async () => {
  const mockTodos = [createMockTodo()];
  mockRepository.findAll.mockResolvedValue(mockTodos);

  const result = await todoService.getAllTodos();

  expect(result).toEqual(mockTodos);
  expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
});
```

## Best Practices

1. **Isolation**: Each test should be independent and not rely on other tests
2. **Fresh State**: Integration tests create a fresh app instance per test
3. **Descriptive Names**: Use clear, descriptive test names
4. **Arrange-Act-Assert**: Follow AAA pattern for test structure
5. **Mock Dependencies**: Unit tests should mock all external dependencies
6. **Test Edge Cases**: Include tests for error conditions and edge cases

## Debugging Tests

### Run a single test with debugging
```bash
node --inspect-brk node_modules/.bin/jest --runInBand todo.service.test.ts
```

### View detailed error output
```bash
npm test -- --verbose
```

### Disable console suppression
Comment out the console.error override in `tests/setup.ts` to see all console output during tests.
