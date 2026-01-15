import { Router } from 'express';
import { testConnection } from '../config/database.js';

const healthRouter = Router();

// The health check route
healthRouter.get('/v1/api/health', async (req, res) => {
    const dbConnected = await testConnection();
    res.json({
        status: 'ok',
        database: dbConnected ? 'connected' : 'disconnected',
    });
});

export default healthRouter;