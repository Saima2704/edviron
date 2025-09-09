import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import authMiddleware from './src/middleware/authMiddleware.js';
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./swagger.json" with { type: "json" };
import transactionRoutes from "./src/routes/transactionRoutes.js";




dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Swagger Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// Connect to MongoDB
try {
  await connectDB(process.env.MONGO_URI);
  console.log('MongoDB Connected Successfully');
} catch (err) {
  console.error('MongoDB connection error:', err);
  process.exit(1);
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use("/api/transactions", transactionRoutes);

// Protected route example
app.get('/api/protected', authMiddleware, (req, res) => {
  res.json({ message: 'You have access to this protected route', user: req.user });
});

// Test route
app.get('/', (req, res) => {
  res.send('Hello from Edviron Backend!');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});

export default app;