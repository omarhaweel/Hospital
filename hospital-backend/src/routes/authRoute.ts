import { Router } from 'express';
import { loginUserService } from '../services/authService.js';
import type { UserLoginRequestDtoType } from '../dtos/UserLoginRequestDto.ts';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';
const authRouter = Router();

// Login a user
authRouter.post('/v1/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user: UserLoginRequestDtoType = { email, password };
    try {
        const userData = await loginUserService(user) as LoginResponseDtoType ?? null;
        if (!userData) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        res.status(200).json({ message: 'User logged in successfully', user: userData ?? null });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error', error: error ?? null });
    }
});


export default authRouter;