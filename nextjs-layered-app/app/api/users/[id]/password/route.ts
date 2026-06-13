import { AuthService } from '@/lib/l2_services/auth.service';
import { NextRequest, NextResponse } from 'next/server';

const authService = new AuthService();

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { newPassword } = body;

    if (!newPassword) {
      return NextResponse.json(
        { error: 'New password is required' },
        { status: 400 }
      );
    }

    await authService.changePassword(id, newPassword);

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
