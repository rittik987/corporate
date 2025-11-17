// app/api/client-auth/check-email/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import prisma from '@/lib/backend/prisma';
import crypto from 'crypto';
import { sendOTP } from '@/lib/backend/email';
import { otpStore } from '@/lib/backend/otp-store';
import { RoleName } from '@prisma/client';

const checkEmailSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export async function POST(request: NextRequest) {
  try {
    const { data, error } = await validateRequest(request, checkEmailSchema);
    if (error) return error;

    const user = await prisma.user.findUnique({
      where: { email: data!.email },
      include: { role: true },
    });

    if (!user) {
      // New user - send OTP
      const otp = crypto.randomInt(100000, 999999).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      otpStore.set(data!.email, otp, expiresAt);

      // In development, log OTP to console for debugging
      if (process.env.NODE_ENV === 'development') {
        console.log('🔐 Development Mode - OTP for', data!.email, ':', otp);
        console.log('⏰ Expires at:', expiresAt);
      }

      // Always send OTP email in both development and production
      try {
        const emailResult = await sendOTP(data!.email, otp);
        if (!emailResult.success) {
          console.error('Failed to send OTP email:', emailResult.error);
        } else {
          console.log('✅ OTP email sent successfully to', data!.email);
        }
      } catch (error) {
        console.error('Error sending OTP email:', error);
      }

      return ApiResponse.success({
        exists: false,
        requiresOTP: true,
        message: 'OTP sent to your email',
      });
    }

    // Check if user is CLIENT role
    if (user.role.name !== RoleName.CLIENT) {
      return ApiResponse.error('This login is for clients only', 403);
    }

    // Existing user - require password
    return ApiResponse.success({
      exists: true,
      requiresPassword: true,
      message: 'Please enter your password',
    });
  } catch (error: any) {
    console.error('Check email error:', error);
    return ApiResponse.error(error.message || 'Failed to check email', 500);
  }
}
