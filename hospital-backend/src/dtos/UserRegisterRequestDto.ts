export interface UserRegisterRequestDto {
    name: string;
    email: string;
    password: string;
    is_admin?: boolean;
}

export type UserRegisterRequestDtoType = UserRegisterRequestDto;