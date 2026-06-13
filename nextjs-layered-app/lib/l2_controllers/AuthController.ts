// L2 - Controller Layer: Authentication Controller
import { NextRequest, NextResponse } from 'next/server';
import { AuthManager } from '../l3_domain/AuthManager';
import { UserRepository } from '../l4_infrastructure/repositories/UserRepository';
import { LoginCredentials } from '../l5_models/AuthData';

export class AuthController {
  private authManager: AuthManager;

  constructor() {
    const repository = new UserRepository();
    this.authManager = new AuthManager(repository);
  }

  // Handle POST /api/auth/register
  async register(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.json();
      const { email, password, name } = body;

      if (!email || !password || !name) {
        return NextResponse.json(
          { error: 'Email, password, and name are required' },
          { status: 400 }
        );
      }

      const user = await this.authManager.register(email, password, name);

      return NextResponse.json({
        message: 'User registered successfully',
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Registration failed' },
        { status: 400 }
      );
    }
  }

  // Handle POST /api/auth/login
  async login(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.json();
      const credentials: LoginCredentials = body;

      if (!credentials.email || !credentials.password) {
        return NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        );
      }

      const authToken = await this.authManager.login(credentials);

      return NextResponse.json({
        message: 'Login successful',
        token: authToken.token,
        userId: authToken.userId,
        role: authToken.role,
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Login failed' },
        { status: 401 }
      );
    }
  }

  // Handle POST /api/auth/logout
  async logout(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.json();
      const { token } = body;

      if (!token) {
        return NextResponse.json(
          { error: 'Token is required' },
          { status: 400 }
        );
      }

      this.authManager.logout(token);

      return NextResponse.json({
        message: 'Logout successful',
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Logout failed' },
        { status: 400 }
      );
    }
  }
}
