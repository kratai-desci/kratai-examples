// L2 - Services Layer: Authentication Controller
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from './auth.service';
import { LoginCredentialsDTO } from '../l3_data/types/auth.types';
import { CreateUserDTO } from '../l3_data/types/user.types';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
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

      const data: CreateUserDTO = { email, password, name };
      const result = await this.authService.register(data);

      return NextResponse.json({
        message: 'User registered successfully',
        user: result.user,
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
      const credentials: LoginCredentialsDTO = body;

      if (!credentials.email || !credentials.password) {
        return NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        );
      }

      const authToken = await this.authService.login(credentials);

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

      this.authService.logout(token);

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
