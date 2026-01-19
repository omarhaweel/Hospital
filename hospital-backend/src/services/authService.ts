import { loginUserRepository } from '../repositories/authRepository.js';
import type { UserLoginRequestDtoType } from '../dtos/UserLoginRequestDto.ts';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';
import type { UserRegisterRequestDtoType } from '../dtos/UserRegisterRequestDto.js';
import { registerUserRepository } from '../repositories/userRepository.js';



async function loginUserService(user: UserLoginRequestDtoType): Promise<LoginResponseDtoType> {
    return await loginUserRepository(user) as LoginResponseDtoType;
}

async function registerUserService(user: UserRegisterRequestDtoType): Promise<LoginResponseDtoType> {
    const createdUser = await registerUserRepository(user) as LoginResponseDtoType ?? null;
    if (!createdUser) {
        throw new Error('Failed to create user');
    }
    return createdUser;
}

export { loginUserService, registerUserService };