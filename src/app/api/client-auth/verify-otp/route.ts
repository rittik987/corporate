// app/api/client-auth/verify-otp/route.ts
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import { otpStore } from '@/lib/backend/otp-store';

const verifyOTPSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export async function POST(request: NextRequest) {
  try {
    const { data, error } = await validateRequest(request, verifyOTPSchema);
    if (error) return error;

    const stored = otpStore.get(data!.email);

    if (!stored) {
      return ApiResponse.error('OTP not found or expired', 400);
    }

    if (new Date() > stored.expiresAt) {
      otpStore.delete(data!.email);
      return ApiResponse.error('OTP expired', 400);
    }

    if (stored.otp !== data!.otp) {
      return ApiResponse.error('Invalid OTP', 400);
    }

    // OTP verified - delete it
    otpStore.delete(data!.email);

    return ApiResponse.success({
      verified: true,
      message: 'OTP verified successfully',
    });
  } catch (error: any) {
    console.error('Verify OTP error:', error);
    return ApiResponse.error(error.message || 'Failed to verify OTP', 500);
  }
}
