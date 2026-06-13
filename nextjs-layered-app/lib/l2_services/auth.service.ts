// L2 - Services Layer: Authentication Service
import { UserRepository } from '../l3_data/repositories/user.repository';
import { createHash, randomBytes } from 'crypto';
import { 
  UserData, 
  PublicUserDTO, 
  CreateUserDTO,
  UpdateUserDTO 
} from '../l3_data/types/user.types';
import {
  LoginCredentialsDTO,
  AuthTokenDTO
} from '../l3_data/types/auth.types';

export class AuthService {
  private repository: UserRepository;

  constructor(repository?: UserRepository) {
    this.repository = repository || new UserRepository();
  }

  // ===== Utility Methods =====
  
  private hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  private verifyPassword(plainPassword: string, hashedPassword: string): boolean {
    const hash = this.hashPassword(plainPassword);
    return hash === hashedPassword;
  }

  private generateToken(userId: string, role: string): AuthTokenDTO {
    const token = randomBytes(32).toString('hex');
    return {
      token,
      userId,
      role: role as 'user' | 'admin',
    };
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private validatePassword(password: string): boolean {
    return password.length >= 8;
  }

  private toPublicDTO(userData: UserData): PublicUserDTO {
    return {
      id: userData.id,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      createdAt: userData.createdAt,
      isActive: userData.isActive,
    };
  }

  // ===== Auth Operations =====

  async register(data: CreateUserDTO): Promise<{ user: PublicUserDTO }> {
    const { email, password, name } = data;

    // Check if user exists
    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Validate
    if (!this.validateEmail(email)) {
      throw new Error('Invalid email format');
    }
    if (!this.validatePassword(password)) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Create user data
    const newUser: UserData = {
      id: randomBytes(16).toString('hex'),
      email,
      password: this.hashPassword(password),
      name,
      role: 'user',
      createdAt: new Date().toISOString(),
      isActive: true,
    };

    // Save
    await this.repository.save(newUser);
    
    return { user: this.toPublicDTO(newUser) };
  }

  async login(credentials: LoginCredentialsDTO): Promise<AuthTokenDTO> {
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

    return this.generateToken(userData.id, userData.role);
  }

  logout(token: string): boolean {
    // In a real application, you would invalidate the token here
    return true;
  }

  // ===== User Operations =====

  async getUserById(userId: string): Promise<PublicUserDTO | null> {
    const userData = await this.repository.findById(userId);
    if (!userData) {
      return null;
    }
    return this.toPublicDTO(userData);
  }

  async updateUser(userId: string, updates: UpdateUserDTO): Promise<PublicUserDTO> {
    const userData = await this.repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    // Validate email if provided
    if (updates.email && !this.validateEmail(updates.email)) {
      throw new Error('Invalid email format');
    }

    // Apply updates
    const updatedUser: UserData = {
      ...userData,
      ...(updates.name && { name: updates.name }),
      ...(updates.email && { email: updates.email }),
    };

    await this.repository.save(updatedUser);
    return this.toPublicDTO(updatedUser);
  }

  async changePassword(userId: string, newPassword: string): Promise<void> {
    const userData = await this.repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    if (!this.validatePassword(newPassword)) {
      throw new Error('Password must be at least 8 characters long');
    }

    userData.password = this.hashPassword(newPassword);
    await this.repository.save(userData);
  }

  // ===== Admin Operations =====

  async getAllUsers(): Promise<PublicUserDTO[]> {
    const users = await this.repository.findAll();
    return users.map(user => this.toPublicDTO(user));
  }

  async banUser(userId: string): Promise<void> {
    const userData = await this.repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    userData.isActive = false;
    await this.repository.save(userData);
  }

  async promoteToAdmin(userId: string): Promise<PublicUserDTO> {
    const userData = await this.repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    userData.role = 'admin';
    await this.repository.save(userData);
    return this.toPublicDTO(userData);
  }

  async deleteUser(userId: string): Promise<boolean> {
    return await this.repository.delete(userId);
  }
}
