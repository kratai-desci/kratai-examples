import { AuthController } from '@/lib/l2_services/auth.controller';
import { NextRequest } from 'next/server';

const controller = new AuthController();

export async function POST(request: NextRequest) {
  return controller.register(request);
}
