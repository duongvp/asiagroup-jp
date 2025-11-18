const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cookieParser())
// Middleware
app.use(cors({
    origin: "*",
    credentials: true,
    exposedHeaders: ['set-cookie']
}));
app.use(helmet());
app.use(morgan('dev'));
// app.use(express.json());
app.use(express.json())
app.use('/uploads', express.static('uploads'));

// Routes  
app.use('/api/auth', authRoutes);


// Middleware xử lý lỗi
app.use(errorHandler);

module.exports = app;