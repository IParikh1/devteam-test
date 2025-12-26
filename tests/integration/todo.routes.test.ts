import request from 'supertest';
import { Application } from 'express';
import { createApp } from '../../src/app';
import { TodoPriority } from '../../src/models/todo.model';

describe('Todo Routes Integration Tests', () => {
  let app: Application;

  beforeEach(() => {
    // Create a fresh app instance for each test to ensure isolation
    app = createApp();
  });

  describe('POST /api/todos', () => {
    it('should create a new todo with all fields', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'This is a test todo',
        completed: false,
        priority: TodoPriority.HIGH,
        dueDate: '2024-12-31T23:59:59.000Z',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(newTodo)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        title: newTodo.title,
        description: newTodo.description,
        completed: newTodo.completed,
        priority: newTodo.priority,
      });
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.createdAt).toBeDefined();
      expect(response.body.data.updatedAt).toBeDefined();
    });

    it('should create a todo with default values', async () => {
      const newTodo = {
        title: 'Minimal Todo',
        description: 'Description only',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(newTodo)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.completed).toBe(false);
      expect(response.body.data.priority).toBe(TodoPriority.MEDIUM);
      expect(response.body.data.dueDate).toBeNull();
    });

    it('should reject todo without title', async () => {
      const invalidTodo = {
        description: 'No title here',
        completed: false,
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Validation failed');
    });

    it('should reject todo without description', async () => {
      const invalidTodo = {
        title: 'No description',
        completed: false,
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Validation failed');
    });

    it('should reject todo with empty title', async () => {
      const invalidTodo = {
        title: '',
        description: 'Valid description',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject todo with title exceeding max length', async () => {
      const invalidTodo = {
        title: 'a'.repeat(201),
        description: 'Valid description',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject todo with description exceeding max length', async () => {
      const invalidTodo = {
        title: 'Valid title',
        description: 'a'.repeat(1001),
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject todo with invalid priority', async () => {
      const invalidTodo = {
        title: 'Valid title',
        description: 'Valid description',
        priority: 'invalid-priority',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject todo with invalid date format', async () => {
      const invalidTodo = {
        title: 'Valid title',
        description: 'Valid description',
        dueDate: 'not-a-date',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject todo with non-boolean completed field', async () => {
      const invalidTodo = {
        title: 'Valid title',
        description: 'Valid description',
        completed: 'yes',
      };

      const response = await request(app)
        .post('/api/todos')
        .send(invalidTodo)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/todos', () => {
    it('should return empty array when no todos exist', async () => {
      const response = await request(app)
        .get('/api/todos')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual([]);
      expect(response.body.count).toBe(0);
    });

    it('should return all todos', async () => {
      // Create multiple todos
      const todo1 = {
        title: 'First Todo',
        description: 'First description',
        priority: TodoPriority.HIGH,
      };
      const todo2 = {
        title: 'Second Todo',
        description: 'Second description',
        priority: TodoPriority.LOW,
      };

      await request(app).post('/api/todos').send(todo1);
      await request(app).post('/api/todos').send(todo2);

      const response = await request(app)
        .get('/api/todos')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.count).toBe(2);
      expect(response.body.data[0].title).toBe(todo1.title);
      expect(response.body.data[1].title).toBe(todo2.title);
    });
  });

  describe('GET /api/todos/:id', () => {
    it('should return a todo by id', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
        priority: TodoPriority.MEDIUM,
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      const response = await request(app)
        .get(`/api/todos/${todoId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(todoId);
      expect(response.body.data.title).toBe(newTodo.title);
    });

    it('should return 404 for non-existent todo', async () => {
      const nonExistentId = '550e8400-e29b-41d4-a716-446655440000';

      const response = await request(app)
        .get(`/api/todos/${nonExistentId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('not found');
    });

    it('should return 400 for invalid UUID', async () => {
      const invalidId = 'not-a-valid-uuid';

      const response = await request(app)
        .get(`/api/todos/${invalidId}`)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Invalid UUID');
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('should update an existing todo completely', async () => {
      const originalTodo = {
        title: 'Original Title',
        description: 'Original description',
        completed: false,
        priority: TodoPriority.LOW,
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(originalTodo);

      const todoId = createResponse.body.data.id;

      const updatedTodo = {
        title: 'Updated Title',
        description: 'Updated description',
        completed: true,
        priority: TodoPriority.HIGH,
        dueDate: '2024-12-31T23:59:59.000Z',
      };

      const response = await request(app)
        .put(`/api/todos/${todoId}`)
        .send(updatedTodo)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(todoId);
      expect(response.body.data.title).toBe(updatedTodo.title);
      expect(response.body.data.description).toBe(updatedTodo.description);
      expect(response.body.data.completed).toBe(updatedTodo.completed);
      expect(response.body.data.priority).toBe(updatedTodo.priority);
      expect(response.body.data.updatedAt).not.toBe(
        createResponse.body.data.updatedAt
      );
    });

    it('should return 404 when updating non-existent todo', async () => {
      const nonExistentId = '550e8400-e29b-41d4-a716-446655440000';
      const updateData = {
        title: 'Updated',
        description: 'Updated',
        completed: true,
        priority: TodoPriority.HIGH,
      };

      const response = await request(app)
        .put(`/api/todos/${nonExistentId}`)
        .send(updateData)
        .expect(404);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid UUID on update', async () => {
      const invalidId = 'invalid-uuid';
      const updateData = {
        title: 'Updated',
        description: 'Updated',
        completed: true,
        priority: TodoPriority.HIGH,
      };

      const response = await request(app)
        .put(`/api/todos/${invalidId}`)
        .send(updateData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject update with missing required fields', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      const incompleteUpdate = {
        title: 'Updated Title',
        // Missing description, completed, and priority
      };

      const response = await request(app)
        .put(`/api/todos/${todoId}`)
        .send(incompleteUpdate)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject update with invalid data types', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      const invalidUpdate = {
        title: 123, // Should be string
        description: 'Valid',
        completed: true,
        priority: TodoPriority.HIGH,
      };

      const response = await request(app)
        .put(`/api/todos/${todoId}`)
        .send(invalidUpdate)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('should partially update a todo (title only)', async () => {
      const originalTodo = {
        title: 'Original Title',
        description: 'Original description',
        completed: false,
        priority: TodoPriority.LOW,
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(originalTodo);

      const todoId = createResponse.body.data.id;

      const patch = {
        title: 'Patched Title',
      };

      const response = await request(app)
        .patch(`/api/todos/${todoId}`)
        .send(patch)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(patch.title);
      expect(response.body.data.description).toBe(originalTodo.description);
      expect(response.body.data.completed).toBe(originalTodo.completed);
      expect(response.body.data.priority).toBe(originalTodo.priority);
    });

    it('should partially update a todo (completed status only)', async () => {
      const originalTodo = {
        title: 'Test Todo',
        description: 'Test description',
        completed: false,
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(originalTodo);

      const todoId = createResponse.body.data.id;

      const patch = {
        completed: true,
      };

      const response = await request(app)
        .patch(`/api/todos/${todoId}`)
        .send(patch)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.completed).toBe(true);
      expect(response.body.data.title).toBe(originalTodo.title);
    });

    it('should partially update a todo (multiple fields)', async () => {
      const originalTodo = {
        title: 'Original',
        description: 'Original description',
        completed: false,
        priority: TodoPriority.LOW,
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(originalTodo);

      const todoId = createResponse.body.data.id;

      const patch = {
        completed: true,
        priority: TodoPriority.HIGH,
      };

      const response = await request(app)
        .patch(`/api/todos/${todoId}`)
        .send(patch)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.completed).toBe(true);
      expect(response.body.data.priority).toBe(TodoPriority.HIGH);
      expect(response.body.data.title).toBe(originalTodo.title);
      expect(response.body.data.description).toBe(originalTodo.description);
    });

    it('should return 404 when patching non-existent todo', async () => {
      const nonExistentId = '550e8400-e29b-41d4-a716-446655440000';
      const patch = {
        completed: true,
      };

      const response = await request(app)
        .patch(`/api/todos/${nonExistentId}`)
        .send(patch)
        .expect(404);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid UUID on patch', async () => {
      const invalidId = 'invalid-uuid';
      const patch = {
        completed: true,
      };

      const response = await request(app)
        .patch(`/api/todos/${invalidId}`)
        .send(patch)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject patch with invalid field values', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      const invalidPatch = {
        priority: 'invalid-priority',
      };

      const response = await request(app)
        .patch(`/api/todos/${todoId}`)
        .send(invalidPatch)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject patch with empty string for title', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      const invalidPatch = {
        title: '',
      };

      const response = await request(app)
        .patch(`/api/todos/${todoId}`)
        .send(invalidPatch)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('should delete an existing todo', async () => {
      const newTodo = {
        title: 'Todo to delete',
        description: 'This will be deleted',
      };

      const createResponse = await request(app)
        .post('/api/todos')
        .send(newTodo);

      const todoId = createResponse.body.data.id;

      await request(app)
        .delete(`/api/todos/${todoId}`)
        .expect(204);

      // Verify it's deleted
      await request(app)
        .get(`/api/todos/${todoId}`)
        .expect(404);
    });

    it('should return 404 when deleting non-existent todo', async () => {
      const nonExistentId = '550e8400-e29b-41d4-a716-446655440000';

      const response = await request(app)
        .delete(`/api/todos/${nonExistentId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid UUID on delete', async () => {
      const invalidId = 'invalid-uuid';

      const response = await request(app)
        .delete(`/api/todos/${invalidId}`)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('Edge Cases and Error Scenarios', () => {
    it('should handle requests to non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Route not found');
    });

    it('should handle health check endpoint', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Server is running');
      expect(response.body.timestamp).toBeDefined();
    });

    it('should handle large payload within limit', async () => {
      const newTodo = {
        title: 'a'.repeat(200), // Max allowed
        description: 'b'.repeat(1000), // Max allowed
      };

      const response = await request(app)
        .post('/api/todos')
        .send(newTodo)
        .expect(201);

      expect(response.body.success).toBe(true);
    });

    it('should create todo with null dueDate explicitly', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'Test description',
        dueDate: null,
      };

      const response = await request(app)
        .post('/api/todos')
        .send(newTodo)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.dueDate).toBeNull();
    });

    it('should handle multiple operations in sequence', async () => {
      // Create
      const createResponse = await request(app)
        .post('/api/todos')
        .send({
          title: 'Sequential Test',
          description: 'Testing operations',
        })
        .expect(201);

      const todoId = createResponse.body.data.id;

      // Read
      await request(app)
        .get(`/api/todos/${todoId}`)
        .expect(200);

      // Update
      await request(app)
        .put(`/api/todos/${todoId}`)
        .send({
          title: 'Updated Sequential',
          description: 'Updated description',
          completed: true,
          priority: TodoPriority.HIGH,
        })
        .expect(200);

      // Patch
      await request(app)
        .patch(`/api/todos/${todoId}`)
        .send({ priority: TodoPriority.LOW })
        .expect(200);

      // Delete
      await request(app)
        .delete(`/api/todos/${todoId}`)
        .expect(204);

      // Verify deletion
      await request(app)
        .get(`/api/todos/${todoId}`)
        .expect(404);
    });

    it('should handle concurrent requests', async () => {
      const todos = Array.from({ length: 5 }, (_, i) => ({
        title: `Concurrent Todo ${i}`,
        description: `Description ${i}`,
      }));

      const promises = todos.map((todo) =>
        request(app).post('/api/todos').send(todo)
      );

      const responses = await Promise.all(promises);

      responses.forEach((response) => {
        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
      });

      const getResponse = await request(app).get('/api/todos');
      expect(getResponse.body.count).toBe(5);
    });
  });

  describe('Content Type and Headers', () => {
    it('should reject non-JSON content type', async () => {
      const response = await request(app)
        .post('/api/todos')
        .set('Content-Type', 'text/plain')
        .send('not json')
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should include proper security headers', async () => {
      const response = await request(app).get('/health');

      // Helmet sets these headers
      expect(response.headers['x-content-type-options']).toBeDefined();
    });
  });
});
