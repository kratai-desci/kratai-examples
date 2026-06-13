// L2 - Services Layer: User Controller
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from './auth.service';
import { UpdateUserDTO } from '../l3_data/types/user.types';

export class UserController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  // Handle GET /api/users/:id
  async getUser(userId: string): Promise<NextResponse> {
    try {
      const user = await this.authService.getUserById(userId);

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ user });
    } catch (error) {
      return NextResponse.json(
        { error: 'Failed to fetch user' },
        { status: 500 }
      );
    }
  }

  // Handle PUT /api/users/:id
  async updateUser(userId: string, request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.json();
      const updates: UpdateUserDTO = {};
      
      if (body.name) updates.name = body.name;
      if (body.email) updates.email = body.email;

      const user = await this.authService.updateUser(userId, updates);

      return NextResponse.json({
        message: 'User updated successfully',
        user,
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to update user' },
        { status: error instanceof Error && error.message === 'User not found' ? 404 : 400 }
      );
    }
  }

  // Handle PUT /api/users/:id/password
  async changePassword(userId: string, request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.json();
      const { newPassword } = body;

      if (!newPassword) {
        return NextResponse.json(
          { error: 'New password is required' },
          { status: 400 }
        );
      }

      await this.authService.changePassword(userId, newPassword);

      return NextResponse.json({
        message: 'Password changed successfully',
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to change password' },
        { status: error instanceof Error && error.message === 'User not found' ? 404 : 400 }
      );
    }
  }
}
