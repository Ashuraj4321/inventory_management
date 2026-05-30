const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Connect Database
connectDB();

// Dynamic CORS Configuration
const allowedOrigins = [
  'http://localhost:5173', // Default Vite local development port
  'http://localhost:3000', // Alternative fallback local port
  'https://inventory-management-1-enuo.onrender.com',
];

// If FRONTEND_URL is set in environment variables, add it to the allowed list
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

const corsOptions = {
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps, curl requests, or postman)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy: Origin not allowed.'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // Crucial if you choose to expand into cookies or sessions later
};

// Middleware
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

// Deployment Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({ status: 'healthy', message: 'Product Management API is running' });
});

// Routes
app.use('/api/products', productRoutes);

// Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));