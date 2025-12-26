import { z } from 'zod';
import { TodoPriority } from '../models/todo.model';

export const createTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title must be at most 200 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description must be at most 1000 characters'),
  completed: z.boolean().default(false),
  priority: z
    .nativeEnum(TodoPriority)
    .default(TodoPriority.MEDIUM),
  dueDate: z
    .string()
    .datetime()
    .transform((str) => new Date(str))
    .nullable()
    .optional()
    .default(null),
});

export const updateTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title must be at most 200 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description must be at most 1000 characters'),
  completed: z.boolean(),
  priority: z.nativeEnum(TodoPriority),
  dueDate: z
    .string()
    .datetime()
    .transform((str) => new Date(str))
    .nullable()
    .optional()
    .default(null),
});

export const patchTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title must not be empty')
    .max(200, 'Title must be at most 200 characters')
    .optional(),
  description: z
    .string()
    .min(1, 'Description must not be empty')
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
  completed: z.boolean().optional(),
  priority: z.nativeEnum(TodoPriority).optional(),
  dueDate: z
    .string()
    .datetime()
    .transform((str) => new Date(str))
    .nullable()
    .optional(),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type PatchTodoInput = z.infer<typeof patchTodoSchema>;
