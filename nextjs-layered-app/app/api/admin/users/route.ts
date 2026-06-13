import { AuthService } from '@/lib/l2_services/auth.service';
import { NextResponse } from 'next/server';

const authService = new AuthService();

export async function GET() {
  try {
    const users = await authService.getAllUsers();
    return NextResponse.json({ users });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
