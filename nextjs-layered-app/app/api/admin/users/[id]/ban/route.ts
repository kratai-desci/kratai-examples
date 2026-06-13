import { AuthService } from '@/lib/l2_services/auth.service';
import { NextRequest, NextResponse } from 'next/server';

const authService = new AuthService();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await authService.banUser(id);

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
