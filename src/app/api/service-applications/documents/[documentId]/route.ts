// app/api/service-applications/documents/[documentId]/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import { requireAuth } from '@/lib/backend/auth';
import prisma from '@/lib/backend/prisma';

export const DELETE = requireAuth(async (request: NextRequest, user, context: any) => {
  try {
    const params = await context.params;

    const document = await prisma.applicationDocument.findUnique({
      where: { id: params.documentId },
      include: { application: true },
    });

    if (!document) {
      return ApiResponse.error('Document not found', 404);
    }

    if (document.application.userId !== user.userId) {
      return ApiResponse.error('Unauthorized', 403);
    }

    if (document.application.status !== 'DRAFT') {
      return ApiResponse.error('Cannot delete documents from submitted application', 400);
    }

    await prisma.applicationDocument.delete({
      where: { id: params.documentId },
    });

    return ApiResponse.success(null, 'Document deleted successfully');
  } catch (error: any) {
    console.error('Delete document error:', error);
    return ApiResponse.error(error.message || 'Failed to delete document', 500);
  }
});
