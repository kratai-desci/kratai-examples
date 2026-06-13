import { AuthService } from '@/lib/l2_services/auth.service';
import { NextRequest, NextResponse } from 'next/server';

const authService = new AuthService();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const admin = await authService.promoteToAdmin(id);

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
