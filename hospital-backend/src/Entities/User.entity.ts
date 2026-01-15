export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    is_admin: boolean;
}

export type UserType = User;