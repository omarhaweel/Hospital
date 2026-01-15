export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    is_admin: boolean;
}

export type CreateUserDtoType = CreateUserDto;