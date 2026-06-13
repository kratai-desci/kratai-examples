// L2 - Controller Layer: User Controller
import { NextRequest, NextResponse } from 'next/server';
import { User } from '../l3_domain/User';
import { UserRepository } from '../l4_infrastructure/repositories/UserRepository';

export class UserController {
  private repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  // Handle GET /api/users/:id
  async getUser(userId: string): Promise<NextResponse> {
    try {
      const userData = await this.repository.findById(userId);

      if (!userData) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const user = User.fromData(userData);

      return NextResponse.json({
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt,
        },
      });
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
      const userData = await this.repository.findById(userId);

      if (!userData) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const user = User.fromData(userData);
      const body = await request.json();

      // Update allowed fields
      if (body.name) user.name = body.name;
      if (body.email) {
        user.email = body.email;
        if (!user.validateEmail()) {
          return NextResponse.json(
            { error: 'Invalid email format' },
            { status: 400 }
          );
        }
      }

      await this.repository.save(user.toJSON());

      return NextResponse.json({
        message: 'User updated successfully',
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Failed to update user' },
        { status: 500 }
      );
    }
  }

  // Handle PUT /api/users/:id/password
  async changePassword(userId: string, request: NextRequest): Promise<NextResponse> {
    try {
      const userData = await this.repository.findById(userId);

      if (!userData) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const user = User.fromData(userData);
      const body = await request.json();
      const { newPassword } = body;

      if (!newPassword) {
        return NextResponse.json(
          { error: 'New password is required' },
          { status: 400 }
        );
      }

      user.changePassword(newPassword);
      await this.repository.save(user.toJSON());

      return NextResponse.json({
        message: 'Password changed successfully',
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to change password' },
        { status: 400 }
      );
    }
  }
}
