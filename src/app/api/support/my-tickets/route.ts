// app/api/support/my-tickets/route.ts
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

    const where: Prisma.SupportTicketWhereInput = {
      userId: user.userId,
    };

    if (status) {
      where.status = status as any;
    }

    const [tickets, total] = await Promise.all([
      prisma.supportTicket.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          application: {
            select: {
              id: true,
              service: {
                select: {
                  name: true,
                },
              },
            },
          },
          messages: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            select: {
              message: true,
              createdAt: true,
            },
          },
        },
      }),
      prisma.supportTicket.count({ where }),
    ]);

    return ApiResponse.success({
      tickets,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Get tickets error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch tickets', 500);
  }
});
