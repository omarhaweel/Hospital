import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { testConnection } from './config/database.js';
import healthRouter from './routes/health.js';
import exampleRouter from './routes/example.js';
import userRouter from './routes/users.js';
import authRouter from './routes/authRoute.js';
import doctorRouter from './routes/doctorRoutes.js';
import nurseRouter from './routes/nursesRoutes.js';
import patientRouter from './routes/patientsRoutes.js';



dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// CORS configuration - Allow requests from frontend
app.use(cors({
    origin: 'http://localhost:5173', // Vite dev server default port
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());


// call the / from example.ts router
app.use('/', exampleRouter);

// call the /health from example.ts router
app.use('/', healthRouter);

// call the /users from users.ts router
app.use('/', userRouter);

// call the /auth from authRoute.ts router
app.use('/', authRouter);

// call the /doctors from doctorRoutes.ts router
app.use('/', doctorRouter);

// call the /nurses from nursesRoutes.ts router
app.use('/', nurseRouter);

// call the /patients from patientsRoutes.ts router
app.use('/', patientRouter);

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