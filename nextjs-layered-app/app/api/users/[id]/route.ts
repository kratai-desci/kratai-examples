import { AuthService } from '@/lib/l2_services/auth.service';
import { NextRequest, NextResponse } from 'next/server';
import { UpdateUserDTO } from '@/lib/l3_data/types/user.types';

const authService = new AuthService();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await authService.getUserById(id);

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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updates: UpdateUserDTO = {};
    
    if (body.name) updates.name = body.name;
    if (body.email) updates.email = body.email;

    const user = await authService.updateUser(id, updates);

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
