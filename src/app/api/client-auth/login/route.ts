// app/api/client-auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import prisma from '@/lib/backend/prisma';
import { generateAccessToken, generateRefreshToken } from '@/lib/backend/jwt';
import { RoleName } from '@prisma/client';

const clientLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(request: NextRequest) {
  try {
    const { data, error } = await validateRequest(request, clientLoginSchema);
    if (error) return error;

    const user = await prisma.user.findUnique({
      where: { email: data!.email },
      include: { role: true },
    });

    if (!user) {
      return ApiResponse.error('Invalid credentials', 401);
    }

    if (user.role.name !== RoleName.CLIENT) {
      return ApiResponse.error('This login is for clients only', 403);
    }

    const isPasswordValid = await bcrypt.compare(data!.password, user.passwordHash);

    if (!isPasswordValid) {
      return ApiResponse.error('Invalid credentials', 401);
    }

    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role.name,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role.name,
        },
        accessToken,
      },
    });

    // Set refresh token cookie
    response.cookies.set('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return ApiResponse.error(error.message || 'Login failed', 500);
  }
}
