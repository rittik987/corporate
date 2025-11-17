// app/api/services/combo-plans/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import prisma from '@/lib/backend/prisma';

export async function GET(request: NextRequest) {
  try {
    const comboPlans = await prisma.comboPlan.findMany({
      orderBy: { popular: 'desc' },
    });

    return ApiResponse.success({ comboPlans });
  } catch (error: any) {
    console.error('Get combo plans error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch combo plans', 500);
  }
}
