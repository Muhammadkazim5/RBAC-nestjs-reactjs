export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  roles: Role[];
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: number;
  name: 'admin' | 'user' | 'moderator';
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roleIds?: number[];
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    roles: {
      id: number;
      name: string;
      description: string;
    }[];
  };
}

export interface CreateUserRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roleIds?: number[];
}

export interface UpdateUserRequest {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
  roleIds?: number[];
}

export interface AssignRoleRequest {
  userId: number;
  roleIds: number[];
}

export interface CreateRoleRequest {
  name: 'admin' | 'user' | 'moderator';
  description?: string;
}

export interface UpdateRoleRequest {
  name?: 'admin' | 'user' | 'moderator';
  description?: string;
}