import express, { Application } from 'express';
import helmet from 'helmet';
import todoRoutes from './routes/todo.routes';
import { errorHandler } from './middleware/error-handler';

export const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet());

  // Request parsing with size limits (prevent DoS)
  app.use(express.json({ limit: '10kb' }));
  app.use(express.urlencoded({ extended: true, limit: '10kb' }));

  // Health check endpoint
  app.get('/health', (_req, res) => {
    res.status(200).json({
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString(),
    });
  });

  // API Routes
  app.use('/api/todos', todoRoutes);

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      message: 'Route not found',
    });
  });

  // Error handler (must be last)
  app.use(errorHandler);

  return app;
};
