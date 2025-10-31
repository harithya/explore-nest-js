import { User } from "@prisma/client";

export interface LoginResponse {
    accessToken: string;
    user: UserWithRole;
}

export interface UserWithRole extends User {
    role: RoleWithPermissions;
}

export interface RoleWithPermissions {
    key: string;
    name: string;
    permissions: string[];
}

