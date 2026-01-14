import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/mongo.js';

// Import routes
import userRoutes from './router/user.router.js';
import employeeRoutes from './router/employeeRoutes.js';
import taskRoutes from './router/taskRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Connect to MongoDB
connectDB().catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Task Management API is running',
    endpoints: {
      users: '/api/users',
      employees: '/api/employees',
      tasks: '/api/tasks'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});