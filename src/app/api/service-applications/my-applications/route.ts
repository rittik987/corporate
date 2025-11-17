// app/api/service-applications/my-applications/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';
import { Prisma } from '@prisma/client';

export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url);
    
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const where: Prisma.ServiceApplicationWhereInput = {
      userId: user.userId,
    };

    if (status) {
      where.status = status as any;
    }

    const [applications, total] = await Promise.all([
      prisma.serviceApplication.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          service: {
            select: {
              id: true,
              name: true,
              slug: true,
              totalPrice: true,
              icon: true,
              deliveryTime: true,
            },
          },
          documents: {
            orderBy: { createdAt: 'desc' },
          },
        },
      }),
      prisma.serviceApplication.count({ where }),
    ]);

    return ApiResponse.success({
      applications,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Get applications error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch applications', 500);
  }
});
