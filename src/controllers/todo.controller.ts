import { Request, Response, NextFunction } from 'express';
import { TodoService } from '../services/todo.service';
import { CreateTodoInput, UpdateTodoInput, PatchTodoInput } from '../validators/todo.validator';

export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  getAll = async (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const todos = await this.todoService.getAllTodos();
      res.status(200).json({
        success: true,
        data: todos,
        count: todos.length,
      });
    } catch (error) {
      next(error);
    }
  };

  getById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const todo = await this.todoService.getTodoById(id);
      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (
    req: Request<{}, {}, CreateTodoInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const todo = await this.todoService.createTodo(req.body);
      res.status(201).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (
    req: Request<{ id: string }, {}, UpdateTodoInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const todo = await this.todoService.updateTodo(id, req.body);
      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  };

  patch = async (
    req: Request<{ id: string }, {}, PatchTodoInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const todo = await this.todoService.patchTodo(id, req.body);
      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      await this.todoService.deleteTodo(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
