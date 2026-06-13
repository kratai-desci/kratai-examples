// L3 - Data Layer: Authentication Data Structures

import { UserRole } from './user.types';

// Request: Login credentials
export interface LoginCredentialsDTO {
  email: string;
  password: string;
}

// Response: Authentication token
export interface AuthTokenDTO {
  token: string;
  userId: string;
  role: UserRole;
}
