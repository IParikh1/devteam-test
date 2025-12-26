import { Todo, CreateTodoDto, UpdateTodoDto, PatchTodoDto } from '../models/todo.model';
import { ITodoRepository } from '../repositories/todo.repository';
import { NotFoundError } from '../errors/app-error';

export class TodoService {
  constructor(private readonly todoRepository: ITodoRepository) {}

  async getAllTodos(): Promise<Todo[]> {
    return this.todoRepository.findAll();
  }

  async getTodoById(id: string): Promise<Todo> {
    const todo = await this.todoRepository.findById(id);
    if (!todo) {
      throw new NotFoundError(`Todo with id ${id} not found`);
    }
    return todo;
  }

  async createTodo(data: CreateTodoDto): Promise<Todo> {
    return this.todoRepository.create(data);
  }

  async updateTodo(id: string, data: UpdateTodoDto): Promise<Todo> {
    const updated = await this.todoRepository.update(id, data);
    if (!updated) {
      throw new NotFoundError(`Todo with id ${id} not found`);
    }
    return updated;
  }

  async patchTodo(id: string, data: PatchTodoDto): Promise<Todo> {
    const patched = await this.todoRepository.patch(id, data);
    if (!patched) {
      throw new NotFoundError(`Todo with id ${id} not found`);
    }
    return patched;
  }

  async deleteTodo(id: string): Promise<void> {
    const deleted = await this.todoRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError(`Todo with id ${id} not found`);
    }
  }
}
