import { TodoService } from '../../src/services/todo.service';
import { ITodoRepository } from '../../src/repositories/todo.repository';
import { NotFoundError } from '../../src/errors/app-error';
import { TodoPriority, Todo, CreateTodoDto, UpdateTodoDto, PatchTodoDto } from '../../src/models/todo.model';

describe('TodoService Unit Tests', () => {
  let todoService: TodoService;
  let mockRepository: jest.Mocked<ITodoRepository>;

  // Helper function to create a mock todo
  const createMockTodo = (overrides?: Partial<Todo>): Todo => ({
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

  beforeEach(() => {
    // Create a mock repository with all required methods
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    };

    todoService = new TodoService(mockRepository);
  });

  describe('getAllTodos', () => {
    it('should return all todos from repository', async () => {
      const mockTodos: Todo[] = [
        createMockTodo({ id: '1', title: 'Todo 1' }),
        createMockTodo({ id: '2', title: 'Todo 2' }),
        createMockTodo({ id: '3', title: 'Todo 3' }),
      ];

      mockRepository.findAll.mockResolvedValue(mockTodos);

      const result = await todoService.getAllTodos();

      expect(result).toEqual(mockTodos);
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
      expect(mockRepository.findAll).toHaveBeenCalledWith();
    });

    it('should return empty array when no todos exist', async () => {
      mockRepository.findAll.mockResolvedValue([]);

      const result = await todoService.getAllTodos();

      expect(result).toEqual([]);
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database error');
      mockRepository.findAll.mockRejectedValue(error);

      await expect(todoService.getAllTodos()).rejects.toThrow('Database error');
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('getTodoById', () => {
    it('should return a todo when it exists', async () => {
      const mockTodo = createMockTodo();
      mockRepository.findById.mockResolvedValue(mockTodo);

      const result = await todoService.getTodoById(mockTodo.id);

      expect(result).toEqual(mockTodo);
      expect(mockRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockRepository.findById).toHaveBeenCalledWith(mockTodo.id);
    });

    it('should throw NotFoundError when todo does not exist', async () => {
      const todoId = '550e8400-e29b-41d4-a716-446655440000';
      mockRepository.findById.mockResolvedValue(null);

      await expect(todoService.getTodoById(todoId)).rejects.toThrow(NotFoundError);
      await expect(todoService.getTodoById(todoId)).rejects.toThrow(
        `Todo with id ${todoId} not found`
      );
      expect(mockRepository.findById).toHaveBeenCalledWith(todoId);
    });

    it('should call repository with correct id', async () => {
      const todoId = '123e4567-e89b-12d3-a456-426614174000';
      const mockTodo = createMockTodo({ id: todoId });
      mockRepository.findById.mockResolvedValue(mockTodo);

      await todoService.getTodoById(todoId);

      expect(mockRepository.findById).toHaveBeenCalledWith(todoId);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database error');
      mockRepository.findById.mockRejectedValue(error);

      await expect(todoService.getTodoById('some-id')).rejects.toThrow('Database error');
    });
  });

  describe('createTodo', () => {
    it('should create a todo with all fields', async () => {
      const createDto: CreateTodoDto = {
        title: 'New Todo',
        description: 'New Description',
        completed: false,
        priority: TodoPriority.HIGH,
        dueDate: new Date('2024-12-31T23:59:59.000Z'),
      };

      const expectedTodo = createMockTodo({
        ...createDto,
        id: 'new-id',
      });

      mockRepository.create.mockResolvedValue(expectedTodo);

      const result = await todoService.createTodo(createDto);

      expect(result).toEqual(expectedTodo);
      expect(mockRepository.create).toHaveBeenCalledTimes(1);
      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
    });

    it('should create a todo with minimal fields', async () => {
      const createDto: CreateTodoDto = {
        title: 'Minimal Todo',
        description: 'Minimal Description',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      };

      const expectedTodo = createMockTodo(createDto);
      mockRepository.create.mockResolvedValue(expectedTodo);

      const result = await todoService.createTodo(createDto);

      expect(result).toEqual(expectedTodo);
      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
    });

    it('should pass through all DTO fields to repository', async () => {
      const createDto: CreateTodoDto = {
        title: 'Test',
        description: 'Test Description',
        completed: true,
        priority: TodoPriority.LOW,
        dueDate: new Date('2024-06-15T12:00:00.000Z'),
      };

      const mockTodo = createMockTodo();
      mockRepository.create.mockResolvedValue(mockTodo);

      await todoService.createTodo(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
    });

    it('should propagate repository errors', async () => {
      const createDto: CreateTodoDto = {
        title: 'Test',
        description: 'Test',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      };

      const error = new Error('Database error');
      mockRepository.create.mockRejectedValue(error);

      await expect(todoService.createTodo(createDto)).rejects.toThrow('Database error');
    });
  });

  describe('updateTodo', () => {
    it('should update an existing todo', async () => {
      const todoId = '123e4567-e89b-12d3-a456-426614174000';
      const updateDto: UpdateTodoDto = {
        title: 'Updated Title',
        description: 'Updated Description',
        completed: true,
        priority: TodoPriority.HIGH,
        dueDate: new Date('2024-12-31T23:59:59.000Z'),
      };

      const updatedTodo = createMockTodo({
        id: todoId,
        ...updateDto,
        updatedAt: new Date('2024-01-02T00:00:00.000Z'),
      });

      mockRepository.update.mockResolvedValue(updatedTodo);

      const result = await todoService.updateTodo(todoId, updateDto);

      expect(result).toEqual(updatedTodo);
      expect(mockRepository.update).toHaveBeenCalledTimes(1);
      expect(mockRepository.update).toHaveBeenCalledWith(todoId, updateDto);
    });

    it('should throw NotFoundError when todo does not exist', async () => {
      const todoId = '550e8400-e29b-41d4-a716-446655440000';
      const updateDto: UpdateTodoDto = {
        title: 'Updated',
        description: 'Updated',
        completed: true,
        priority: TodoPriority.HIGH,
        dueDate: null,
      };

      mockRepository.update.mockResolvedValue(null);

      await expect(todoService.updateTodo(todoId, updateDto)).rejects.toThrow(NotFoundError);
      await expect(todoService.updateTodo(todoId, updateDto)).rejects.toThrow(
        `Todo with id ${todoId} not found`
      );
      expect(mockRepository.update).toHaveBeenCalledWith(todoId, updateDto);
    });

    it('should pass all fields to repository', async () => {
      const todoId = 'test-id';
      const updateDto: UpdateTodoDto = {
        title: 'Full Update',
        description: 'Complete description',
        completed: false,
        priority: TodoPriority.LOW,
        dueDate: new Date('2025-01-01T00:00:00.000Z'),
      };

      const mockTodo = createMockTodo();
      mockRepository.update.mockResolvedValue(mockTodo);

      await todoService.updateTodo(todoId, updateDto);

      expect(mockRepository.update).toHaveBeenCalledWith(todoId, updateDto);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database error');
      mockRepository.update.mockRejectedValue(error);

      const updateDto: UpdateTodoDto = {
        title: 'Test',
        description: 'Test',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      };

      await expect(todoService.updateTodo('some-id', updateDto)).rejects.toThrow(
        'Database error'
      );
    });
  });

  describe('patchTodo', () => {
    it('should partially update a todo (single field)', async () => {
      const todoId = '123e4567-e89b-12d3-a456-426614174000';
      const patchDto: PatchTodoDto = {
        completed: true,
      };

      const patchedTodo = createMockTodo({
        id: todoId,
        completed: true,
        updatedAt: new Date('2024-01-02T00:00:00.000Z'),
      });

      mockRepository.patch.mockResolvedValue(patchedTodo);

      const result = await todoService.patchTodo(todoId, patchDto);

      expect(result).toEqual(patchedTodo);
      expect(mockRepository.patch).toHaveBeenCalledTimes(1);
      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should partially update a todo (multiple fields)', async () => {
      const todoId = '123e4567-e89b-12d3-a456-426614174000';
      const patchDto: PatchTodoDto = {
        title: 'New Title',
        priority: TodoPriority.HIGH,
        completed: true,
      };

      const patchedTodo = createMockTodo({
        id: todoId,
        ...patchDto,
      });

      mockRepository.patch.mockResolvedValue(patchedTodo);

      const result = await todoService.patchTodo(todoId, patchDto);

      expect(result).toEqual(patchedTodo);
      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should throw NotFoundError when todo does not exist', async () => {
      const todoId = '550e8400-e29b-41d4-a716-446655440000';
      const patchDto: PatchTodoDto = {
        completed: true,
      };

      mockRepository.patch.mockResolvedValue(null);

      await expect(todoService.patchTodo(todoId, patchDto)).rejects.toThrow(NotFoundError);
      await expect(todoService.patchTodo(todoId, patchDto)).rejects.toThrow(
        `Todo with id ${todoId} not found`
      );
      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should handle patch with only title', async () => {
      const todoId = 'test-id';
      const patchDto: PatchTodoDto = {
        title: 'Only Title Updated',
      };

      const mockTodo = createMockTodo({ title: 'Only Title Updated' });
      mockRepository.patch.mockResolvedValue(mockTodo);

      const result = await todoService.patchTodo(todoId, patchDto);

      expect(result.title).toBe(patchDto.title);
      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should handle patch with only description', async () => {
      const todoId = 'test-id';
      const patchDto: PatchTodoDto = {
        description: 'Only Description Updated',
      };

      const mockTodo = createMockTodo({ description: 'Only Description Updated' });
      mockRepository.patch.mockResolvedValue(mockTodo);

      await todoService.patchTodo(todoId, patchDto);

      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should handle patch with only priority', async () => {
      const todoId = 'test-id';
      const patchDto: PatchTodoDto = {
        priority: TodoPriority.HIGH,
      };

      const mockTodo = createMockTodo({ priority: TodoPriority.HIGH });
      mockRepository.patch.mockResolvedValue(mockTodo);

      await todoService.patchTodo(todoId, patchDto);

      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should handle patch with only dueDate', async () => {
      const todoId = 'test-id';
      const newDueDate = new Date('2024-12-31T23:59:59.000Z');
      const patchDto: PatchTodoDto = {
        dueDate: newDueDate,
      };

      const mockTodo = createMockTodo({ dueDate: newDueDate });
      mockRepository.patch.mockResolvedValue(mockTodo);

      await todoService.patchTodo(todoId, patchDto);

      expect(mockRepository.patch).toHaveBeenCalledWith(todoId, patchDto);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database error');
      mockRepository.patch.mockRejectedValue(error);

      const patchDto: PatchTodoDto = {
        completed: true,
      };

      await expect(todoService.patchTodo('some-id', patchDto)).rejects.toThrow(
        'Database error'
      );
    });
  });

  describe('deleteTodo', () => {
    it('should delete an existing todo', async () => {
      const todoId = '123e4567-e89b-12d3-a456-426614174000';
      mockRepository.delete.mockResolvedValue(true);

      await todoService.deleteTodo(todoId);

      expect(mockRepository.delete).toHaveBeenCalledTimes(1);
      expect(mockRepository.delete).toHaveBeenCalledWith(todoId);
    });

    it('should throw NotFoundError when todo does not exist', async () => {
      const todoId = '550e8400-e29b-41d4-a716-446655440000';
      mockRepository.delete.mockResolvedValue(false);

      await expect(todoService.deleteTodo(todoId)).rejects.toThrow(NotFoundError);
      await expect(todoService.deleteTodo(todoId)).rejects.toThrow(
        `Todo with id ${todoId} not found`
      );
      expect(mockRepository.delete).toHaveBeenCalledWith(todoId);
    });

    it('should not return any value on successful deletion', async () => {
      const todoId = 'test-id';
      mockRepository.delete.mockResolvedValue(true);

      const result = await todoService.deleteTodo(todoId);

      expect(result).toBeUndefined();
    });

    it('should call repository with correct id', async () => {
      const todoId = 'specific-todo-id';
      mockRepository.delete.mockResolvedValue(true);

      await todoService.deleteTodo(todoId);

      expect(mockRepository.delete).toHaveBeenCalledWith(todoId);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database error');
      mockRepository.delete.mockRejectedValue(error);

      await expect(todoService.deleteTodo('some-id')).rejects.toThrow('Database error');
    });
  });

  describe('Error Handling', () => {
    it('should preserve NotFoundError properties', async () => {
      const todoId = 'non-existent-id';
      mockRepository.findById.mockResolvedValue(null);

      try {
        await todoService.getTodoById(todoId);
        fail('Should have thrown NotFoundError');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundError);
        if (error instanceof NotFoundError) {
          expect(error.statusCode).toBe(404);
          expect(error.message).toBe(`Todo with id ${todoId} not found`);
          expect(error.isOperational).toBe(true);
        }
      }
    });

    it('should handle repository returning null consistently', async () => {
      const todoId = 'test-id';

      mockRepository.findById.mockResolvedValue(null);
      await expect(todoService.getTodoById(todoId)).rejects.toThrow(NotFoundError);

      mockRepository.update.mockResolvedValue(null);
      await expect(
        todoService.updateTodo(todoId, {
          title: 'test',
          description: 'test',
          completed: false,
          priority: TodoPriority.MEDIUM,
          dueDate: null,
        })
      ).rejects.toThrow(NotFoundError);

      mockRepository.patch.mockResolvedValue(null);
      await expect(todoService.patchTodo(todoId, { completed: true })).rejects.toThrow(
        NotFoundError
      );

      mockRepository.delete.mockResolvedValue(false);
      await expect(todoService.deleteTodo(todoId)).rejects.toThrow(NotFoundError);
    });
  });

  describe('Repository Integration', () => {
    it('should not modify input data', async () => {
      const createDto: CreateTodoDto = {
        title: 'Original',
        description: 'Original Description',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      };

      const originalDto = { ...createDto };
      mockRepository.create.mockResolvedValue(createMockTodo());

      await todoService.createTodo(createDto);

      expect(createDto).toEqual(originalDto);
    });

    it('should call repository methods only once per service call', async () => {
      mockRepository.findAll.mockResolvedValue([]);
      await todoService.getAllTodos();
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);

      const mockTodo = createMockTodo();
      mockRepository.findById.mockResolvedValue(mockTodo);
      await todoService.getTodoById('test-id');
      expect(mockRepository.findById).toHaveBeenCalledTimes(1);

      mockRepository.create.mockResolvedValue(mockTodo);
      await todoService.createTodo({
        title: 'test',
        description: 'test',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      });
      expect(mockRepository.create).toHaveBeenCalledTimes(1);

      mockRepository.update.mockResolvedValue(mockTodo);
      await todoService.updateTodo('test-id', {
        title: 'test',
        description: 'test',
        completed: false,
        priority: TodoPriority.MEDIUM,
        dueDate: null,
      });
      expect(mockRepository.update).toHaveBeenCalledTimes(1);

      mockRepository.patch.mockResolvedValue(mockTodo);
      await todoService.patchTodo('test-id', { completed: true });
      expect(mockRepository.patch).toHaveBeenCalledTimes(1);

      mockRepository.delete.mockResolvedValue(true);
      await todoService.deleteTodo('test-id');
      expect(mockRepository.delete).toHaveBeenCalledTimes(1);
    });
  });
});
