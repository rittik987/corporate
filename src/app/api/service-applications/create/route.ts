// app/api/service-applications/create/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

const createApplicationSchema = z.object({
  serviceId: z.string(),
  formData: z.record(z.string(), z.unknown()).optional(),
});

export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { data, error } = await validateRequest(request, createApplicationSchema);
    if (error) return error;

    // Verify service exists
    const service = await prisma.publicService.findUnique({
      where: { id: data!.serviceId },
    });

    if (!service) {
      return ApiResponse.error('Service not found', 404);
    }

    const application = await prisma.serviceApplication.create({
      data: {
        userId: user.userId,
        serviceId: data!.serviceId,
        formData: (data!.formData || {}) as any,
        status: 'DRAFT',
        paymentAmount: service.totalPrice,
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

    return ApiResponse.created(application, 'Application created successfully');
  } catch (error: any) {
    console.error('Create application error:', error);
    return ApiResponse.error(error.message || 'Failed to create application', 500);
  }
});
