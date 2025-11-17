// app/api/support/create/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

const createTicketSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.enum(['GENERAL_INQUIRY', 'TECHNICAL_ISSUE', 'BILLING_PAYMENT', 'APPLICATION_STATUS', 'DOCUMENT_HELP', 'OTHER']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  applicationId: z.string().optional(),
});

export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { data, error } = await validateRequest(request, createTicketSchema);
    if (error) return error;

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: user.userId,
        subject: data!.subject,
        description: data!.description,
        category: data!.category,
        priority: data!.priority || 'MEDIUM',
        applicationId: data!.applicationId,
        status: 'OPEN',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        application: data!.applicationId ? {
          select: {
            id: true,
            service: {
              select: {
                name: true,
              },
            },
          },
        } : false,
      },
    });

    return ApiResponse.created(ticket, 'Support ticket created successfully');
  } catch (error: any) {
    console.error('Create ticket error:', error);
    return ApiResponse.error(error.message || 'Failed to create ticket', 500);
  }
});
