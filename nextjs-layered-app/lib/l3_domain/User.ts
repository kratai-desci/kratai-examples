// L3 - Business Logic Layer: User Domain Model
import { randomUUID } from 'crypto';

// Domain Types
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

export class User {
  public id: string;
  public email: string;
  protected password: string;
  public name: string;
  public role: UserRole;
  public createdAt: string;
  public isActive: boolean;

  constructor(data: Partial<UserData>) {
    this.id = data.id || randomUUID();
    this.email = data.email || '';
    this.password = data.password || '';
    this.name = data.name || '';
    this.role = data.role || 'user';
    this.createdAt = data.createdAt || new Date().toISOString();
    this.isActive = data.isActive ?? true;
  }

  // Business Logic: Email Validation
  validateEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  // Business Logic: Password Requirements
  validatePassword(password: string): boolean {
    return password.length >= 8;
  }

  // Business Logic: Change Password
  changePassword(newPassword: string): boolean {
    if (!this.validatePassword(newPassword)) {
      throw new Error('Password must be at least 8 characters long');
    }
    this.password = newPassword;
    return true;
  }

  // Business Logic: Activate/Deactivate Account
  setActive(active: boolean): void {
    this.isActive = active;
  }

  // Convert to plain object for storage
  toJSON(): UserData {
    return {
      id: this.id,
      email: this.email,
      password: this.password,
      name: this.name,
      role: this.role,
      createdAt: this.createdAt,
      isActive: this.isActive,
    };
  }

  // Create User from stored data
  static fromData(data: UserData): User {
    return new User(data);
  }
}
