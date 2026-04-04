const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const createError = require('http-errors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());
app.use(morgan('dev'));

// Static folders
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection (Moved to app.js to match root project style but kept URI logic)
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital_curator';
mongoose.connect(mongoURI);
mongoose.connection.on('connected', () => {
    console.log('✅ Connected to MongoDB');
});
mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB Connection Error:', err);
});

// App Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to The Digital Curator API' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/articles', require('./routes/articles'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/order-items', require('./routes/orderItems'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/carts', require('./routes/carts'));
app.use('/api/addresses', require('./routes/addresses'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/system-logs', require('./routes/systemLogs'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/videos', require('./routes/videos'));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
    next(createError(404));
});

// Error handling
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.json({ 
    message: err.message,
    error: req.app.get('env') === 'development' ? err : {}
  });
});

module.exports = app;
