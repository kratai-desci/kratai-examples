// L3 - Business Logic Layer: Authentication Manager
import { User, UserRole } from './User';
import { Admin } from './Admin';
import { UserRepository } from '../l4_repositories/UserRepository';
import { createHash, randomBytes } from 'crypto';

// Authentication Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthToken {
  token: string;
  userId: string;
  role: UserRole;
}

export class AuthManager {
  private repository: UserRepository;

  constructor(repository: UserRepository) {
    this.repository = repository;
  }

  // Business Logic: Hash password
  hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  // Business Logic: Verify password
  verifyPassword(plainPassword: string, hashedPassword: string): boolean {
    const hash = this.hashPassword(plainPassword);
    return hash === hashedPassword;
  }

  // Business Logic: Generate authentication token
  generateToken(userId: string, role: string): AuthToken {
    const token = randomBytes(32).toString('hex');
    return {
      token,
      userId,
      role: role as 'user' | 'admin',
    };
  }

  // Business Logic: Register new user
  async register(email: string, password: string, name: string): Promise<User> {
    // Check if user already exists
    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const user = new User({ email, name, password: this.hashPassword(password) });

    // Validate
    if (!user.validateEmail()) {
      throw new Error('Invalid email format');
    }
    if (!user.validatePassword(password)) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Save to repository
    await this.repository.save(user.toJSON());
    return user;
  }

  // Business Logic: Login
  async login(credentials: LoginCredentials): Promise<AuthToken> {
    const userData = await this.repository.findByEmail(credentials.email);
    
    if (!userData) {
      throw new Error('Invalid credentials');
    }

    if (!this.verifyPassword(credentials.password, userData.password)) {
      throw new Error('Invalid credentials');
    }

    if (!userData.isActive) {
      throw new Error('Account is deactivated');
    }

    // Create appropriate user type
    const user = userData.role === 'admin' 
      ? Admin.fromData(userData)
      : User.fromData(userData);

    return this.generateToken(user.id, user.role);
  }

  // Business Logic: Logout (in real app, would invalidate token)
  logout(token: string): boolean {
    // In a real application, you would invalidate the token here
    // For this example, we'll just return true
    return true;
  }
}
