import { ApiService } from './base/api.service';
import { apiConfig } from '@/config/api.config';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export class AuthService extends ApiService {
  constructor() {
    super('auth');
  }

  async login(credentials: LoginCredentials) {
    return this.post<AuthResponse>(`${apiConfig.endpoints.auth}/login`, credentials);
  }

  async register(userData: RegisterData) {
    return this.post<AuthResponse>(`${apiConfig.endpoints.auth}/register`, userData);
  }

  async logout() {
    return this.post<void>(`${apiConfig.endpoints.auth}/logout`, {});
  }

  async refreshToken(refreshToken: string) {
    return this.post<AuthResponse>(`${apiConfig.endpoints.auth}/refresh`, {
      refreshToken,
    });
  }

  async getCurrentUser() {
    return this.get<User>(`${apiConfig.endpoints.auth}/me`);
  }

  async updateProfile(userData: Partial<User>) {
    return this.put<User>(`${apiConfig.endpoints.auth}/profile`, userData);
  }

  async changePassword(oldPassword: string, newPassword: string) {
    return this.put<void>(`${apiConfig.endpoints.auth}/password`, {
      oldPassword,
      newPassword,
    });
  }

  async forgotPassword(email: string) {
    return this.post<void>(`${apiConfig.endpoints.auth}/forgot-password`, { email });
  }

  async resetPassword(token: string, newPassword: string) {
    return this.post<void>(`${apiConfig.endpoints.auth}/reset-password`, {
      token,
      newPassword,
    });
  }
}

export const authService = new AuthService();