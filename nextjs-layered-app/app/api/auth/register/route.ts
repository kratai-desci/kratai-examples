import { AuthController } from '@/lib/l2_controllers/AuthController';
import { NextRequest } from 'next/server';

const controller = new AuthController();

export async function POST(request: NextRequest) {
  return controller.register(request);
}
