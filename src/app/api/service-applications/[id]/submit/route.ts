// app/api/service-applications/[id]/submit/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

const submitApplicationSchema = z.object({
  paymentId: z.string().optional(),
});

export const POST = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const params = await context.params;
    const { data, error } = await validateRequest(request, submitApplicationSchema);
    if (error) return error;

    const application = await prisma.serviceApplication.findUnique({
      where: { id: params.id },
      include: {
        service: true,
        documents: true,
      },
    });

    if (!application) {
      return ApiResponse.error('Application not found', 404);
    }

    if (application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    if (application.status !== 'DRAFT') {
      return ApiResponse.error('Application already submitted', 400);
    }

    const updated = await prisma.serviceApplication.update({
      where: { id: params.id },
      data: {
        status: 'SUBMITTED',
        submittedAt: new Date(),
        paymentId: data!.paymentId,
        paymentStatus: data!.paymentId ? 'COMPLETED' : 'PENDING',
        paidAt: data!.paymentId ? new Date() : null,
      },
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
        documents: true,
      },
    });

    return ApiResponse.success(updated, 'Application submitted successfully');
  } catch (error: any) {
    console.error('Submit application error:', error);
    return ApiResponse.error(error.message || 'Failed to submit application', 500);
  }
});
