import { Router } from 'express';
import { registerUserService, getUserByEmailService } from '../services/userService.js';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';
import type { UserRegisterRequestDtoType } from '../dtos/UserRegisterRequestDto.js';
const userRouter = Router();

// Register a new user
userRouter.post('/v1/api/users/register', async (req, res) => {
    const { name, email, password, is_admin } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    
    const user: UserRegisterRequestDtoType = { name, email, password, is_admin: is_admin ?? false };
    try {
        const createdUser = await registerUserService(user);
        return res.status(201).json({ message: 'User created successfully', user: createdUser });
    } catch (error: any) {
        console.error('Registration error:', error);
        
        // Handle specific errors
        if (error.message === 'User already exists') {
            return res.status(409).json({ message: 'User already exists with this email' });
        }
        
        if (error.message === 'Failed to create user') {
            return res.status(500).json({ message: 'Failed to create user', error: error.message });
        }
        
        // Database errors
        if (error.code) {
            console.error('Database error code:', error.code);
            if (error.code === '23505') { // Unique constraint violation
                return res.status(409).json({ message: 'User already exists with this email' });
            }
        }
        
        return res.status(500).json({ 
            message: 'Internal server error', 
            error: error.message || 'Unknown error',
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
});

// Get a user by email
userRouter.get('/v1/api/users/get/:email', async (req, res) => {
    const { email } = req.params;
    try {
        const user = await getUserByEmailService(email) as LoginResponseDtoType ?? null;
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        if (user.is_admin) {
            return res.status(200).json({ message: 'Admin user fetched successfully', user: user ?? null });
        }
        return res.status(200).json({ message: 'Normal user fetched successfully', user: user ?? null });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error', error: error ?? null });
    }
});


export default userRouter;
