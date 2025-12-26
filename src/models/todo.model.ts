export enum TodoPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: TodoPriority;
  dueDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateTodoDto = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateTodoDto = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;

export type PatchTodoDto = Partial<Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>>;
