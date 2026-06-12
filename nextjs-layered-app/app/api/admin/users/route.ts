import { AdminController } from '@/lib/l2_controllers/AdminController';
import { NextRequest } from 'next/server';

const controller = new AdminController();

export async function GET() {
  return controller.getAllUsers();
}
