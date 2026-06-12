import { UserController } from '@/lib/l2_controllers/UserController';
import { NextRequest } from 'next/server';

const controller = new UserController();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return controller.getUser(id);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return controller.updateUser(id, request);
}
