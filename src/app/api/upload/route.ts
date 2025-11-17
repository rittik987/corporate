// app/api/upload/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import { requireAuth } from '@/lib/backend/auth';
import cloudinary from '@/lib/backend/cloudinary';

export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return ApiResponse.error('No file provided', 400);
    }

    // Check file size (10MB limit)
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      return ApiResponse.error('File size exceeds 10MB limit', 400);
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'corporate-sathi/applications',
          resource_type: 'auto',
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(buffer);
    });

    const uploadResult = result as any;

    return ApiResponse.success({
      file: {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        format: uploadResult.format,
        size: uploadResult.bytes,
      },
    }, 'File uploaded successfully');
  } catch (error: any) {
    console.error('Upload error:', error);
    return ApiResponse.error(error.message || 'Failed to upload file', 500);
  }
});
