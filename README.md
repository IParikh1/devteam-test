# Todo REST API

[![CI](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml)

A production-quality RESTful API for managing todos, built with TypeScript, Express.js, and comprehensive testing.

## Features

- Full CRUD operations for todo items
- Input validation with Zod
- Type-safe TypeScript implementation
- Comprehensive error handling
- Security best practices with Helmet
- In-memory data storage
- Complete test coverage (unit & integration tests)
- Layered architecture (Controllers, Services, Repositories)

## Technology Stack

- **Runtime**: Node.js 20
- **Language**: TypeScript
- **Framework**: Express.js
- **Validation**: Zod
- **Security**: Helmet
- **Testing**: Jest + Supertest
- **Development**: ts-node-dev

## Quick Start

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd devteam-test

# Install dependencies
npm install
```

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

The server will start on `http://localhost:3000` by default.

### Running Tests

```bash
# Run all tests with coverage
npm test

# Run tests in watch mode
npm run test:watch
```

## API Endpoints

### Base URL
```
http://localhost:3000/api/todos
```

### Health Check
```http
GET /health
```
Returns server health status.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-25T10:00:00.000Z"
}
```

### Get All Todos
```http
GET /api/todos
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-string",
      "title": "Complete project",
      "description": "Finish the todo API implementation",
      "completed": false,
      "priority": "high",
      "dueDate": "2025-12-31T23:59:59.000Z",
      "createdAt": "2025-12-25T10:00:00.000Z",
      "updatedAt": "2025-12-25T10:00:00.000Z"
    }
  ]
}
```

### Get Todo by ID
```http
GET /api/todos/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the todo API implementation",
    "completed": false,
    "priority": "high",
    "dueDate": "2025-12-31T23:59:59.000Z",
    "createdAt": "2025-12-25T10:00:00.000Z",
    "updatedAt": "2025-12-25T10:00:00.000Z"
  }
}
```

### Create Todo
```http
POST /api/todos
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the todo API implementation",
  "completed": false,
  "priority": "high",
  "dueDate": "2025-12-31T23:59:59.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the todo API implementation",
    "completed": false,
    "priority": "high",
    "dueDate": "2025-12-31T23:59:59.000Z",
    "createdAt": "2025-12-25T10:00:00.000Z",
    "updatedAt": "2025-12-25T10:00:00.000Z"
  }
}
```

### Update Todo (Full Update)
```http
PUT /api/todos/:id
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true,
  "priority": "medium",
  "dueDate": "2025-12-31T23:59:59.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Updated title",
    "description": "Updated description",
    "completed": true,
    "priority": "medium",
    "dueDate": "2025-12-31T23:59:59.000Z",
    "createdAt": "2025-12-25T10:00:00.000Z",
    "updatedAt": "2025-12-25T10:15:00.000Z"
  }
}
```

### Update Todo (Partial Update)
```http
PATCH /api/todos/:id
Content-Type: application/json
```

**Request Body:**
```json
{
  "completed": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the todo API implementation",
    "completed": true,
    "priority": "high",
    "dueDate": "2025-12-31T23:59:59.000Z",
    "createdAt": "2025-12-25T10:00:00.000Z",
    "updatedAt": "2025-12-25T10:20:00.000Z"
  }
}
```

### Delete Todo
```http
DELETE /api/todos/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

## Data Model

### Todo Object
```typescript
{
  id: string;           // UUID
  title: string;        // Required, 1-200 characters
  description: string;  // Required, 1-1000 characters
  completed: boolean;   // Required
  priority: "low" | "medium" | "high";  // Required
  dueDate: Date | null; // Optional
  createdAt: Date;      // Auto-generated
  updatedAt: Date;      // Auto-generated
}
```

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common HTTP Status Codes
- `200 OK` - Successful GET, PUT, PATCH requests
- `201 Created` - Successful POST request
- `400 Bad Request` - Invalid input or validation error
- `404 Not Found` - Todo not found
- `500 Internal Server Error` - Server error

## Project Structure

```
devteam-test/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── repositories/    # Data access layer
│   ├── models/          # TypeScript interfaces
│   ├── validators/      # Zod schemas
│   ├── middleware/      # Express middleware
│   ├── errors/          # Custom error classes
│   ├── routes/          # Route definitions
│   ├── app.ts           # Express app configuration
│   └── index.ts         # Application entry point
├── tests/
│   ├── unit/            # Unit tests
│   ├── integration/     # Integration tests
│   └── helpers/         # Test utilities
└── package.json
```

## CI/CD

This project uses GitHub Actions for continuous integration:

- Automated builds on push to main and pull requests
- TypeScript compilation checks
- Automated test suite execution
- Code coverage reporting

See [.github/workflows/ci.yml](.github/workflows/ci.yml) for details.

## Development

### Code Style

The project follows TypeScript best practices:
- Strict type checking enabled
- ES2020 target
- ESModule system
- Comprehensive error handling

### Adding New Features

1. Create/update models in `src/models/`
2. Add validation schemas in `src/validators/`
3. Implement repository methods in `src/repositories/`
4. Add business logic in `src/services/`
5. Create controller handlers in `src/controllers/`
6. Define routes in `src/routes/`
7. Write tests in `tests/`

## License

ISC

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request
