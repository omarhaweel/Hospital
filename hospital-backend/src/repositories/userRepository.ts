import pool from '../config/database.js';
import type { CreateUserDtoType } from '../dtos/CreateUser.dto.js';
import type {UserType } from '../Entities/User.entity.js';

async function createUserRepository(user: CreateUserDtoType): Promise<UserType> {
    const query = 'INSERT INTO users (name, email, password, is_admin) VALUES ($1, $2, $3, $4) RETURNING id, name, email, password, created_at, is_admin';
    const result = await pool.query(query, [user.name, user.email, user.password, user.is_admin]);
    return result.rows[0] as UserType;
}

async function getUserByEmailRepository(email: string): Promise<UserType> {
    const query = 'SELECT id, name, email, password, created_at, is_admin FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0] as UserType;
}

export { createUserRepository, getUserByEmailRepository };