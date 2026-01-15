import express from 'express';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';
import healthRouter from './routes/health.js';
import exampleRouter from './routes/example.js';
import userRouter from './routes/users.js';



dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
app.use(express.json());


// call the / from example.ts router
app.use('/', exampleRouter);

// call the /health from example.ts router
app.use('/', healthRouter);

// call the /users from users.ts router
app.use('/', userRouter);

// The PORT is used here to start the server
app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
    if (NODE_ENV === 'development') {
        console.log(`Access it at: http://localhost:${PORT}`)
    }
    
    // Test database connection on startup
    if (process.env.DATABASE_URL) {
        await testConnection();
    } else {
        console.log('DATABASE_URL not set - database features disabled');
    }
});

export default app;