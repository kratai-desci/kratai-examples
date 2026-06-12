import { AdminController } from '@/lib/l2_controllers/AdminController';
import { NextRequest } from 'next/server';

const controller = new AdminController();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return controller.promoteToAdmin(id);
}
