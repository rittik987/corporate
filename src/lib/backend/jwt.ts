// lib/backend/jwt.ts
import jwt from 'jsonwebtoken';
import { env } from './env';
import { RoleName } from '@prisma/client';

export interface JwtPayload {
  userId: string;
  email: string;
  role: RoleName;
}

// Access token
export const generateAccessToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN } as any);
};

// Refresh token
export const generateRefreshToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.REFRESH_TOKEN_EXPIRES_IN } as any);
};

// Verify token
export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};
