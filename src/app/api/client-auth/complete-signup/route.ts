// app/api/client-auth/complete-signup/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { ApiResponse } from '@/lib/backend/response';
import { validateRequest } from '@/lib/backend/validation';
import prisma from '@/lib/backend/prisma';
import { generateAccessToken, generateRefreshToken } from '@/lib/backend/jwt';
import { RoleName } from '@prisma/client';

const completeSignupSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export async function POST(request: NextRequest) {
  try {
    const { data, error } = await validateRequest(request, completeSignupSchema);
    if (error) return error;

    console.log('📝 Complete signup request:', data!.email);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data!.email },
    });

    if (existingUser) {
      return ApiResponse.error('User already exists', 400);
    }

    // Get or create CLIENT role
    let clientRole = await prisma.role.findUnique({
      where: { name: RoleName.CLIENT },
    });

    if (!clientRole) {
      clientRole = await prisma.role.create({
        data: {
          name: RoleName.CLIENT,
          description: 'Client user',
          permissions: ['view_services', 'create_requests'],
        },
      });
    }

    const passwordHash = await bcrypt.hash(data!.password, 10);
    const userId = `CLI${Date.now()}`;

    const user = await prisma.user.create({
      data: {
        id: userId,
        email: data!.email,
        passwordHash,
        name: data!.name,
        phone: data!.phone,
        roleId: clientRole.id,
        emailVerified: new Date(),
        mustChangePassword: false,
      },
      include: { role: true },
    });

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

    console.log('✅ Signup successful for:', user.email);

    const response = NextResponse.json(
      {
        success: true,
        message: 'Account created successfully',
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role.name,
          },
          accessToken,
        },
      },
      { status: 201 }
    );

    // Set refresh token cookie
    response.cookies.set('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('❌ Complete signup error:', error);
    return ApiResponse.error(error.message || 'Failed to complete signup', 500);
  }
}
