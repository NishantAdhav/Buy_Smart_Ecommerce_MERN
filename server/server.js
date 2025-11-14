require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/usercrud');
const productRoutes = require('./routes/productcrud');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Products';
mongoose.connect(MONGO_URI, { })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('Mongo error:', err.message));

// Health
app.get('/', (_req, res) => res.send('API is running'));

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));


// Try endpoints:

// POST /api/auth/register

// POST /api/auth/login

// GET /api/products/list

// POST /api/products/create

// GET /api/orders (all)

// GET /api/orders/:email (by customer email)

// POST /api/orders (create)