import { registerUserRepository, getUserByEmailRepository } from '../repositories/userRepository.js';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';
import type { UserRegisterRequestDtoType } from '../dtos/UserRegisterRequestDto.ts';


async function registerUserService(user: UserRegisterRequestDtoType): Promise<LoginResponseDtoType> {
    const createdUser = await registerUserRepository(user) as LoginResponseDtoType ?? null;
    if (!createdUser) {
        throw new Error('Failed to create user');
    }
    return createdUser;
}

async function getUserByEmailService(email: string): Promise<LoginResponseDtoType> {
    const user = await getUserByEmailRepository(email) as LoginResponseDtoType ?? null;
    if (!user) {
        throw new Error('User not found');
    }
    return user;
}

export { registerUserService, getUserByEmailService };