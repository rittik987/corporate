// app/api/services/slug/[slug]/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import prisma from '@/lib/backend/prisma';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const params = await context.params;
    const service = await prisma.publicService.findUnique({
      where: { slug: params.slug },
      include: {
        category: true,
      }
    });

    if (!service) {
      return ApiResponse.error('Service not found', 404);
    }

    return ApiResponse.success(service);
  } catch (error: any) {
    console.error('Get service error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch service', 500);
  }
}
