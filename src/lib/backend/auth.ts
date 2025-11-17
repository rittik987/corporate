// lib/backend/auth.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, JwtPayload } from './jwt';
import prisma from './prisma';
import { RoleName } from '@prisma/client';

export interface AuthenticatedRequest extends NextRequest {
  user?: JwtPayload;
}

export async function getAuthUser(request: NextRequest): Promise<JwtPayload | null> {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    // Verify user exists in database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: { role: true },
    });

    if (!user) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email,
      role: user.role.name,
    };
  } catch (error) {
    return null;
  }
}

export function requireAuth(handler: (request: NextRequest, user: JwtPayload, context?: any) => Promise<NextResponse>) {
  return async (request: NextRequest, context?: any) => {
    const user = await getAuthUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    return handler(request, user, context);
  };
}

export function requireAdmin(handler: (request: NextRequest, user: JwtPayload) => Promise<NextResponse>) {
  return async (request: NextRequest) => {
    const user = await getAuthUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (user.role !== RoleName.ADMIN) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Admin access required' },
        { status: 403 }
      );
    }

    return handler(request, user);
  };
}
