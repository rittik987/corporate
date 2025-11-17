// app/api/service-applications/[id]/documents/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

const uploadDocumentSchema = z.object({
  documentType: z.string(),
  documentLabel: z.string(),
  fileName: z.string(),
  fileUrl: z.string(),
  fileSize: z.number().optional(),
  mimeType: z.string().optional(),
});

export const POST = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const { params } = context;
    const resolvedParams = await params;
    const { data, error } = await validateRequest(request, uploadDocumentSchema);
    if (error) return error;

    // Check if application exists and belongs to user
    const application = await prisma.serviceApplication.findUnique({
      where: { id: resolvedParams.id },
    });

    if (!application) {
      return ApiResponse.error('Application not found', 404);
    }

    if (application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    if (application.status !== 'DRAFT') {
      return ApiResponse.error('Cannot upload documents to submitted application', 400);
    }

    const document = await prisma.applicationDocument.create({
      data: {
        applicationId: resolvedParams.id,
        uploadedById: user.userId,
        documentType: data!.documentType,
        documentLabel: data!.documentLabel,
        fileName: data!.fileName,
        fileUrl: data!.fileUrl,
        fileSize: data!.fileSize,
        mimeType: data!.mimeType,
        category: 'USER_UPLOADED',
      },
    });

    return ApiResponse.created(document, 'Document uploaded successfully');
  } catch (error: any) {
    console.error('Upload document error:', error);
    return ApiResponse.error(error.message || 'Failed to upload document', 500);
  }
});
