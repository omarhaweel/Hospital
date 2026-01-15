import { createUserRepository, getUserByEmailRepository } from '../repositories/userRepository.js';
import type { CreateUserDtoType } from '../dtos/CreateUser.dto.js';
import type { UserType } from '../Entities/User.entity.js';

async function createUserService(user: CreateUserDtoType): Promise<UserType> {
    return await createUserRepository(user);
}

async function getUserByEmailService(email: string): Promise<UserType> {
    return await getUserByEmailRepository(email);
}

export { createUserService, getUserByEmailService };