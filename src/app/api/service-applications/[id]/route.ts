// app/api/service-applications/[id]/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

const updateApplicationSchema = z.object({
  formData: z.record(z.string(), z.unknown()),
});

export const GET = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const params = await context.params;
    const application = await prisma.serviceApplication.findUnique({
      where: { id: params.id },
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
    });

    if (!application) {
      return ApiResponse.error('Application not found', 404);
    }

    if (application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    return ApiResponse.success(application);
  } catch (error: any) {
    console.error('Get application error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch application', 500);
  }
});

export const PUT = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const params = await context.params;
    const { data, error } = await validateRequest(request, updateApplicationSchema);
    if (error) return error;

    const application = await prisma.serviceApplication.findUnique({
      where: { id: params.id },
    });

    if (!application) {
      return ApiResponse.error('Application not found', 404);
    }

    if (application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    if (application.status !== 'DRAFT') {
      return ApiResponse.error('Cannot update submitted application', 400);
    }

    const updated = await prisma.serviceApplication.update({
      where: { id: params.id },
      data: {
        formData: data!.formData as any,
      },
      include: {
        service: {
          select: {
            id: true,
            name: true,
            slug: true,
            totalPrice: true,
            icon: true,
          },
        },
        documents: true,
      },
    });

    return ApiResponse.success(updated, 'Application updated successfully');
  } catch (error: any) {
    console.error('Update application error:', error);
    return ApiResponse.error(error.message || 'Failed to update application', 500);
  }
});

export const DELETE = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const params = await context.params;
    const application = await prisma.serviceApplication.findUnique({
      where: { id: params.id },
    });

    if (!application) {
      return ApiResponse.error('Application not found', 404);
    }

    if (application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    if (application.status !== 'DRAFT') {
      return ApiResponse.error('Cannot delete submitted application', 400);
    }

    await prisma.serviceApplication.delete({
      where: { id: params.id },
    });

    return ApiResponse.success(null, 'Application deleted successfully');
  } catch (error: any) {
    console.error('Delete application error:', error);
    return ApiResponse.error(error.message || 'Failed to delete application', 500);
  }
});
