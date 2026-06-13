import { AuthService } from '@/lib/l2_services/auth.service';
import { NextRequest, NextResponse } from 'next/server';
import { LoginCredentialsDTO } from '@/lib/l3_data/types/auth.types';

const authService = new AuthService();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const credentials: LoginCredentialsDTO = body;

    if (!credentials.email || !credentials.password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const authToken = await authService.login(credentials);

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
