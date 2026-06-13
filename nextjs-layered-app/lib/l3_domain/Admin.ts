// L3 - Business Logic Layer: Admin Domain Model (extends User)
import { User } from './User';
import { UserData } from '../l5_models/UserData';
import { UserRepository } from '../l4_infrastructure/repositories/UserRepository';

export class Admin extends User {
  constructor(data: Partial<UserData>) {
    super({ ...data, role: 'admin' });
  }

  // Business Logic: Admin can ban users
  async banUser(userId: string, repository: UserRepository): Promise<boolean> {
    const userData = await repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    const user = User.fromData(userData);
    user.setActive(false);
    await repository.save(user.toJSON());
    return true;
  }

  // Business Logic: Admin can promote users to admin
  async promoteToAdmin(userId: string, repository: UserRepository): Promise<Admin> {
    const userData = await repository.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    const admin = new Admin(userData);
    await repository.save(admin.toJSON());
    return admin;
  }

  // Business Logic: Admin can view all users
  async getAllUsers(repository: UserRepository): Promise<User[]> {
    const usersData = await repository.findAll();
    return usersData.map(data => User.fromData(data));
  }

  // Business Logic: Admin can permanently delete users
  async deleteUser(userId: string, repository: UserRepository): Promise<boolean> {
    return await repository.delete(userId);
  }

  // Override to always return admin role
  static fromData(data: UserData): Admin {
    return new Admin(data);
  }
}
