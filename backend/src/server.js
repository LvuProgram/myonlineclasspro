import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import quoteRoutes from './routes/quoteRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import expertRoutes from './routes/expertRoutes.js';
import formRoutes from './routes/formRoutes.js';

dotenv.config();

const app = express();

// Security Middleware
app.use(helmet());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // max 5 login/register attempts per hour
  skipSuccessfulRequests: true,
  message: 'Too many authentication attempts, please try again later.',
});

app.use('/api/', limiter);
app.use('/api/auth/', authLimiter);

// CORS Configuration
const baseOrigins = [
  'http://localhost:5173',
  'http://localhost:5174', 
  'http://localhost:5175',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5175',
];

// Parse FRONTEND_URL environment variable (can contain comma-separated URLs)
let envOrigins = [];
if (process.env.FRONTEND_URL) {
  envOrigins = process.env.FRONTEND_URL.split(',').map(url => url.trim());
}

const allowedOrigins = [...baseOrigins, ...envOrigins].filter(
  (origin, index, self) => self.indexOf(origin) === index // Remove duplicates
);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Database Connection
let isDBConnected = false;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/myonlineclasspro', {
      retryWrites: true,
      w: 'majority',
      tls: true,
      tlsAllowInvalidCertificates: false,
    });
    isDBConnected = true;
  } catch (err) {
    isDBConnected = false;
    // Retry connection every 5 seconds
    setTimeout(connectDB, 5000);
  }
};

connectDB();

// Middleware to check DB connection
app.use((req, res, next) => {
  if (!isDBConnected) {
    return res.status(503).json({ 
      message: 'Database is not connected. Please try again in a moment.',
      status: 'connecting'
    });
  }
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/experts', expertRoutes);
app.use('/api/forms', formRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error Handler
app.use(errorHandler);

export default app;
