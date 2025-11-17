// app/api/services/route.ts
import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/backend/response';
import prisma from '@/lib/backend/prisma';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'popular';
    const popular = searchParams.get('popular');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const skip = (page - 1) * limit;

    // Build where clause
    const where: Prisma.PublicServiceWhereInput = {};

    if (category) {
      // Check if category is an ID or slug
      if (category.includes('-')) {
        where.category = { slug: category };
      } else {
        where.categoryId = category;
      }
    }

    if (popular === 'true') {
      where.popular = true;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { shortDescription: { contains: search, mode: 'insensitive' } },
        { fullDescription: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Build orderBy
    let orderBy: Prisma.PublicServiceOrderByWithRelationInput = {};
    switch (sortBy) {
      case 'popular':
        orderBy = { popular: 'desc' };
        break;
      case 'price-low':
        orderBy = { totalPrice: 'asc' };
        break;
      case 'price-high':
        orderBy = { totalPrice: 'desc' };
        break;
      case 'name':
        orderBy = { name: 'asc' };
        break;
    }

    const [services, total] = await Promise.all([
      prisma.publicService.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              icon: true,
              color: true,
            }
          }
        }
      }),
      prisma.publicService.count({ where })
    ]);

    return ApiResponse.success({
      services,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    console.error('Get services error:', error);
    return ApiResponse.error(error.message || 'Failed to fetch services', 500);
  }
}
