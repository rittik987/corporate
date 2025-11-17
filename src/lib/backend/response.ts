// lib/backend/response.ts
import { NextResponse } from 'next/server';

export class ApiResponse {
  static success(data: any, message = 'Success', status = 200) {
    return NextResponse.json(
      {
        success: true,
        message,
        data,
      },
      { status }
    );
  }

  static error(message: string, status = 500, errors?: any) {
    return NextResponse.json(
      {
        success: false,
        message,
        ...(errors && { errors }),
      },
      { status }
    );
  }

  static created(data: any, message = 'Created successfully') {
    return this.success(data, message, 201);
  }

  static noContent() {
    return new NextResponse(null, { status: 204 });
  }
}
