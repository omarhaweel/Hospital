export interface UserEntity {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    is_admin: boolean;
}

export type UserEntityType = UserEntity;
