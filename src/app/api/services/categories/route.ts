// app/api/services/categories/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import prisma from '@/lib/backend/prisma';

export async function GET(request: NextRequest) {
  try {
    const categories = await prisma.publicServiceCategory.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { services: true }
        }
      }
    });

    return ApiResponse.success(categories);
  } catch (error: any) {
    console.error('Get categories error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch categories', 500);
  }
}
