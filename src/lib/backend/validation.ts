// lib/backend/validation.ts
import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';
import { ApiResponse } from './response';

export async function validateRequest<T>(
  request: NextRequest,
  schema: z.ZodSchema<T>
): Promise<{ data: T | null; error: NextResponse | null }> {
  try {
    const body = await request.json();
    const data = schema.parse(body);
    return { data, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        data: null,
        error: ApiResponse.error('Validation failed', 400, error.issues),
      };
    }
    return {
      data: null,
      error: ApiResponse.error('Invalid request body', 400),
    };
  }
}

export function validateQueryParams<T>(
  request: NextRequest,
  schema: z.ZodSchema<T>
): { data: T | null; error: NextResponse | null } {
  try {
    const { searchParams } = new URL(request.url);
    const params: any = {};
    
    searchParams.forEach((value, key) => {
      params[key] = value;
    });
    
    const data = schema.parse(params);
    return { data, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        data: null,
        error: ApiResponse.error('Validation failed', 400, error.issues),
      };
    }
    return {
      data: null,
      error: ApiResponse.error('Invalid query parameters', 400),
    };
  }
}
