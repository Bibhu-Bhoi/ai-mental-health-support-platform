const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { env } = require('./config/env');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/error.middleware');
const { rateLimiter } = require('./middlewares/rateLimit.middleware');

const app = express();

app.use(
    cors({
        origin: env.CORS_ORIGIN || 'http://localhost:5173',
        credentials: true
    })
);
app.use(express.json());
app.use(morgan('dev'));

app.use(rateLimiter);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API is healthy' });
});

// API routes
app.use('/api', routes);

// Error handler
app.use(errorHandler);

module.exports = app;
