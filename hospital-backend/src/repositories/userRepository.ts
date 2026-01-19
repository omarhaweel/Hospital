import pool from '../config/database.js';
import type { UserRegisterRequestDtoType } from '../dtos/UserRegisterRequestDto.ts';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';

async function registerUserRepository(user: UserRegisterRequestDtoType): Promise<LoginResponseDtoType> {
    try {
        // If user already exists, throw an error
        const checkUserQuery = 'SELECT * FROM users WHERE email = $1';
        const checkUserResult = await pool.query(checkUserQuery, [user.email]);
        if (checkUserResult.rows.length > 0) {
            throw new Error('User already exists');
        }
        
        // Create a new user
        const query = 'INSERT INTO users (name, email, password, is_admin) VALUES ($1, $2, $3, $4) RETURNING id, name, email, is_admin';
        const result = await pool.query(query, [user.name, user.email, user.password, user.is_admin]);
        
        if (!result.rows || result.rows.length === 0) {
            throw new Error('Failed to create user - no data returned');
        }
        
        const createdUser = result.rows[0];
        console.log('User created successfully:', { id: createdUser.id, email: createdUser.email });
        
        return {
            id: createdUser.id,
            name: createdUser.name,
            email: createdUser.email,
            is_admin: createdUser.is_admin
        } as LoginResponseDtoType;
    } catch (error: any) {
        console.error('Error in registerUserRepository:', error);
        
        // Re-throw known errors
        if (error.message === 'User already exists') {
            throw error;
        }
        
        // Wrap database errors
        throw new Error(`Database error: ${error.message || 'Unknown error'}`);
    }
}

async function getUserByEmailRepository(email: string): Promise<LoginResponseDtoType> {
    const query = 'SELECT id, name, email, is_admin FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    const user = result.rows[0] as LoginResponseDtoType ?? null;
    if (!user) {
        throw new Error('User not found');
    }
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        is_admin: user.is_admin
    } as LoginResponseDtoType;
}


export { registerUserRepository, getUserByEmailRepository };