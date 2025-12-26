import { Router } from 'express';
import { TodoController } from '../controllers/todo.controller';
import { TodoService } from '../services/todo.service';
import { TodoRepository } from '../repositories/todo.repository';
import { validate } from '../middleware/validate';
import { validateId } from '../middleware/validate-id';
import {
  createTodoSchema,
  updateTodoSchema,
  patchTodoSchema,
} from '../validators/todo.validator';

const router = Router();

// Initialize dependencies
const todoRepository = new TodoRepository();
const todoService = new TodoService(todoRepository);
const todoController = new TodoController(todoService);

// Routes
router.get('/', todoController.getAll);
router.get('/:id', validateId, todoController.getById);
router.post('/', validate(createTodoSchema), todoController.create);
router.put('/:id', validateId, validate(updateTodoSchema), todoController.update);
router.patch('/:id', validateId, validate(patchTodoSchema), todoController.patch);
router.delete('/:id', validateId, todoController.delete);

export default router;
