import { Router } from 'express';
import { testConnection } from '../config/database.js';

const NODE_ENV = process.env.NODE_ENV || 'development';
const exampleRouter = Router();


// The example route
exampleRouter.get('/v1/api/example', (req, res) => {
    res.send('Hello From Backend');
});


export default exampleRouter;