const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const { logger } = require('./config/logger');
const { env } = require('./config/env');

const PORT = env.PORT || 4000;

const server = http.createServer(app);

const start = async () => {
    try {
        await connectDB();
        server.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
        });
    } catch (err) {
        logger.error('Failed to start server', err);
        process.exit(1);
    }
};

start();
