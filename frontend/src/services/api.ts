import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse, 
  User, 
  Role, 
  CreateUserRequest, 
  UpdateUserRequest, 
  AssignRoleRequest, 
  CreateRoleRequest, 
  UpdateRoleRequest 
} from '../types/auth';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    console.log('API Service initialized with baseURL:', baseURL);
    
    this.api = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.log('API: 401 error detected, checking if should redirect to login');
          // Only redirect to login if we're not on register page and not during registration
          if (!window.location.pathname.includes('/register')) {
            console.log('API: Redirecting to login due to 401 error');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
          } else {
            console.log('API: 401 error on register page, not redirecting');
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      console.log('API: Sending login request to /auth/login', credentials);
      const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/login', credentials);
      console.log('API: Login response received', response.data);
      return response.data;
    } catch (error: unknown) {
      console.error('API: Login request failed', error);
      throw error;
    }
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      console.log('API: Sending registration request to /auth/register', userData);
      const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/register', userData);
      console.log('API: Registration response received', response.data);
      return response.data;
    } catch (error: unknown) {
      console.error('API: Registration request failed', error);
      throw error;
    }
  }

  async getProfile(): Promise<User> {
    const response: AxiosResponse<User> = await this.api.get('/auth/profile');
    return response.data;
  }

  // User endpoints
  async getUsers(): Promise<User[]> {
    const response: AxiosResponse<User[]> = await this.api.get('/users');
    return response.data;
  }

  async getUser(id: number): Promise<User> {
    const response: AxiosResponse<User> = await this.api.get(`/users/${id}`);
    return response.data;
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    const response: AxiosResponse<User> = await this.api.post('/users', userData);
    return response.data;
  }

  async updateUser(id: number, userData: UpdateUserRequest): Promise<User> {
    const response: AxiosResponse<User> = await this.api.patch(`/users/${id}`, userData);
    return response.data;
  }

  async updateProfile(userData: UpdateUserRequest): Promise<User> {
    const response: AxiosResponse<User> = await this.api.patch('/users/profile', userData);
    return response.data;
  }

  async assignRoles(assignData: AssignRoleRequest): Promise<User> {
    const response: AxiosResponse<User> = await this.api.post('/users/assign-roles', assignData);
    return response.data;
  }

  async removeRoles(userId: number, roleIds: number[]): Promise<User> {
    const response: AxiosResponse<User> = await this.api.delete(`/users/${userId}/roles`, {
      data: { roleIds }
    });
    return response.data;
  }

  async deleteUser(id: number): Promise<void> {
    await this.api.delete(`/users/${id}`);
  }

  // Role endpoints
  async getRoles(): Promise<Role[]> {
    const response: AxiosResponse<Role[]> = await this.api.get('/roles');
    return response.data;
  }

  async getRolesPublic(): Promise<Role[]> {
    const response: AxiosResponse<Role[]> = await this.api.get('/roles/public');
    return response.data;
  }

  async getRole(id: number): Promise<Role> {
    const response: AxiosResponse<Role> = await this.api.get(`/roles/${id}`);
    return response.data;
  }

  async createRole(roleData: CreateRoleRequest): Promise<Role> {
    const response: AxiosResponse<Role> = await this.api.post('/roles', roleData);
    return response.data;
  }

  async updateRole(id: number, roleData: UpdateRoleRequest): Promise<Role> {
    const response: AxiosResponse<Role> = await this.api.patch(`/roles/${id}`, roleData);
    return response.data;
  }

  async deleteRole(id: number): Promise<void> {
    await this.api.delete(`/roles/${id}`);
  }
}

export const apiService = new ApiService();
