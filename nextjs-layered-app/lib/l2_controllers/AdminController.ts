// L2 - Controller Layer: Admin Controller
import { NextRequest, NextResponse } from 'next/server';
import { Admin } from '../l3_domain/Admin';
import { User } from '../l3_domain/User';
import { UserRepository } from '../l4_infrastructure/repositories/UserRepository';

export class AdminController {
  private repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  // Handle GET /api/admin/users
  async getAllUsers(): Promise<NextResponse> {
    try {
      // In real app, verify admin authentication here
      const adminData = await this.repository.findAll();
      const admin = new Admin(adminData[0] || {});

      const users = await admin.getAllUsers(this.repository);

      return NextResponse.json({
        users: users.map(user => ({
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt,
        })),
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Failed to fetch users' },
        { status: 500 }
      );
    }
  }

  // Handle POST /api/admin/users/:id/ban
  async banUser(userId: string): Promise<NextResponse> {
    try {
      // Create admin instance (in real app, get from auth context)
      const adminData = await this.repository.findAll();
      const admin = new Admin(adminData[0] || {});

      await admin.banUser(userId, this.repository);

      return NextResponse.json({
        message: 'User banned successfully',
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to ban user' },
        { status: 400 }
      );
    }
  }

  // Handle POST /api/admin/users/:id/promote
  async promoteToAdmin(userId: string): Promise<NextResponse> {
    try {
      // Create admin instance (in real app, get from auth context)
      const adminData = await this.repository.findAll();
      const admin = new Admin(adminData[0] || {});

      const newAdmin = await admin.promoteToAdmin(userId, this.repository);

      return NextResponse.json({
        message: 'User promoted to admin successfully',
        admin: {
          id: newAdmin.id,
          email: newAdmin.email,
          name: newAdmin.name,
          role: newAdmin.role,
        },
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to promote user' },
        { status: 400 }
      );
    }
  }

  // Handle DELETE /api/admin/users/:id
  async deleteUser(userId: string): Promise<NextResponse> {
    try {
      // Create admin instance (in real app, get from auth context)
      const adminData = await this.repository.findAll();
      const admin = new Admin(adminData[0] || {});

      const deleted = await admin.deleteUser(userId, this.repository);

      if (!deleted) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'User deleted successfully',
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Failed to delete user' },
        { status: 500 }
      );
    }
  }
}
