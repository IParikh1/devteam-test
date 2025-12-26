import { Todo, TodoPriority, CreateTodoDto } from '../../src/models/todo.model';

/**
 * Test utility functions for creating test data
 */

/**
 * Creates a mock Todo object with default or overridden values
 */
export const createMockTodo = (overrides?: Partial<Todo>): Todo => ({
  id: '123e4567-e89b-12d3-a456-426614174000',
  title: 'Test Todo',
  description: 'Test Description',
  completed: false,
  priority: TodoPriority.MEDIUM,
  dueDate: null,
  createdAt: new Date('2024-01-01T00:00:00.000Z'),
  updatedAt: new Date('2024-01-01T00:00:00.000Z'),
  ...overrides,
});

/**
 * Creates a valid CreateTodoDto object
 */
export const createValidTodoDto = (overrides?: Partial<CreateTodoDto>): CreateTodoDto => ({
  title: 'Valid Todo',
  description: 'Valid Description',
  completed: false,
  priority: TodoPriority.MEDIUM,
  dueDate: null,
  ...overrides,
});

/**
 * Generates an array of mock todos
 */
export const createMockTodos = (count: number): Todo[] => {
  return Array.from({ length: count }, (_, index) =>
    createMockTodo({
      id: `id-${index}`,
      title: `Todo ${index + 1}`,
      description: `Description ${index + 1}`,
    })
  );
};

/**
 * Valid UUID for testing
 */
export const VALID_UUID = '550e8400-e29b-41d4-a716-446655440000';

/**
 * Invalid UUID for testing
 */
export const INVALID_UUID = 'not-a-valid-uuid';

/**
 * Sleep utility for async testing
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
