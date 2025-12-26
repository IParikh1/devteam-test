# Todo REST API - Architecture Document

## 1. API Endpoint Definitions

### Base URL
```
/api/v1
```

### Endpoints

| Method | Path | Description | Request Body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/todos` | Get all todos | - | `Todo[]` |
| GET | `/todos/:id` | Get todo by ID | - | `Todo` |
| POST | `/todos` | Create new todo | `CreateTodoDTO` | `Todo` |
| PUT | `/todos/:id` | Update todo | `UpdateTodoDTO` | `Todo` |
| PATCH | `/todos/:id` | Partial update | `PatchTodoDTO` | `Todo` |
| DELETE | `/todos/:id` | Delete todo | - | `204 No Content` |

### Request/Response Schemas

#### Todo Response
```typescript
{
  id: string;          // UUID v4
  title: string;
  description: string | null;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  createdAt: string;   // ISO 8601 timestamp
  updatedAt: string;   // ISO 8601 timestamp
}
```

## 2. Project Structure

```
src/
├── index.ts                    # Application entry point
├── app.ts                      # Express app configuration
├── models/
│   └── todo.model.ts           # Todo interface and types
├── validators/
│   └── todo.validator.ts       # Zod validation schemas
├── controllers/
│   └── todo.controller.ts      # HTTP request handlers
├── services/
│   └── todo.service.ts         # Business logic layer
├── repositories/
│   └── todo.repository.ts      # Data access layer
├── routes/
│   └── todo.routes.ts          # Route definitions
├── middleware/
│   ├── error-handler.ts        # Global error handling
│   └── validate.ts             # Validation middleware
└── errors/
    └── app-error.ts            # Custom error classes
```

## 3. Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Validation | Zod | TypeScript-first, runtime + compile-time safety |
| Architecture | 4-layer | Separation of concerns, testability |
| Storage | In-memory (interface-based) | Easy to swap for database later |
| Error Handling | Centralized middleware | Consistent responses |
