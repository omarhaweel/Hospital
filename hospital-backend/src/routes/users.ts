import { Router } from 'express';
import { createUserService, getUserByEmailService } from '../services/userService.js';
import type { CreateUserDtoType } from '../dtos/CreateUser.dto.js';
const userRouter = Router();

userRouter.post('/v1/api/users/create', async (req, res) => {
    const { name, email, password, is_admin } = req.body;
    const user: CreateUserDtoType = { name, email, password, is_admin: is_admin ?? false };
    try {
        const createdUser = await createUserService(user);
        res.status(201).json({ message: 'User created successfully', user: createdUser ?? null });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error ?? null });
    }
});

userRouter.get('/v1/api/users/get/:email', async (req, res) => {
    const { email } = req.params;
    try {
        const user = await getUserByEmailService(email);
        if (user.is_admin) {
            res.status(200).json({ message: 'Admin user fetched successfully', user: user ?? null });
        } else {
            res.status(200).json({ message: 'Normal user fetched successfully', user: user ?? null });
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error ?? null });
    }
});

export default userRouter;
