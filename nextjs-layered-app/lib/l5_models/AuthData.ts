// L5 - Data Models: Authentication Data Structures

import { UserRole } from './UserData';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthToken {
  token: string;
  userId: string;
  role: UserRole;
}
