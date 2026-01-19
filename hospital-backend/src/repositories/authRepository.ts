import pool from '../config/database.js';
import type { UserLoginRequestDtoType } from '../dtos/UserLoginRequestDto.ts';
import type { LoginResponseDtoType } from '../dtos/LoginResponseDto.ts';

async function loginUserRepository(user: UserLoginRequestDtoType): Promise<LoginResponseDtoType> {
    const query = 'SELECT id, name, email, is_admin FROM users WHERE email = $1 AND password = $2';
    const result = await pool.query(query, [user.email, user.password]);
    return result.rows[0] as LoginResponseDtoType;
}

export { loginUserRepository };
