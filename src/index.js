import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger.js';
import { initDb } from './db.js';
import { errorResponse } from './utils/response.js';

// Routes
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import protectedRoutes from './routes/protected.js';
import errorRoutes from './routes/errors.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database
initDb()
  .then(() => console.log('Database connected'))
  .catch(err => console.error('Database connection error:', err));

// Swagger Documentation
app.use('/docs-api', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Sample Node.js API!',
    docs: '/docs-api'
  });
});

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/errors', errorRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  return errorResponse(res, 'Route not found', 404);
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  return errorResponse(res, err.message || 'Something went wrong!', 500);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger Docs available at http://localhost:${PORT}/docs-api`);
});
