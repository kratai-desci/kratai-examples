// L3 - Data Layer: User Data Structures

export type UserRole = 'user' | 'admin';

// Internal: Full data structure with sensitive fields (used internally)
export interface UserData {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}

// External: Public API response (no sensitive data)
export interface PublicUserDTO {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}

// Request: Create user
export interface CreateUserDTO {
  email: string;
  password: string;
  name: string;
}

// Request: Update user
export interface UpdateUserDTO {
  name?: string;
  email?: string;
}
