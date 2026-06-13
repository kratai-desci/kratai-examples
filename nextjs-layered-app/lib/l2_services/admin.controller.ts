// L2 - Services Layer: Admin Controller
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from './auth.service';

export class AdminController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  // Handle GET /api/admin/users
  async getAllUsers(): Promise<NextResponse> {
    try {
      const users = await this.authService.getAllUsers();

      return NextResponse.json({ users });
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
      await this.authService.banUser(userId);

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
      const admin = await this.authService.promoteToAdmin(userId);

      return NextResponse.json({
        message: 'User promoted to admin successfully',
        admin,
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
      const deleted = await this.authService.deleteUser(userId);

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
