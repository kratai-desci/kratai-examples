// L5 - Data Models: User Data Structure

export type UserRole = 'user' | 'admin';

export interface UserData {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}
