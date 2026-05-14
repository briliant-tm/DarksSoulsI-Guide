import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-in-production';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret-key-change-in-production';
const JWT_EXPIRY = process.env.JWT_EXPIRY || '15m';
const JWT_REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || '7d';

export interface JWTPayload {
  userId: string;
  email: string;
  username: string;
  type: 'access' | 'refresh';
}

export class TokenService {
  static generateAccessToken(userId: string, email: string, username: string): string {
    return jwt.sign(
      {
        userId,
        email,
        username,
        type: 'access'
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRY }
    );
  }

  static generateRefreshToken(userId: string, email: string, username: string): string {
    return jwt.sign(
      {
        userId,
        email,
        username,
        type: 'refresh'
      },
      JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRY }
    );
  }

  static verifyAccessToken(token: string): JWTPayload | null {
    try {
      const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;
      if (payload.type !== 'access') {
        return null;
      }
      return payload;
    } catch (error) {
      return null;
    }
  }

  static verifyRefreshToken(token: string): JWTPayload | null {
    try {
      const payload = jwt.verify(token, JWT_REFRESH_SECRET) as JWTPayload;
      if (payload.type !== 'refresh') {
        return null;
      }
      return payload;
    } catch (error) {
      return null;
    }
  }

  static getExpiryTime(type: 'access' | 'refresh'): number {
    // Simple parser for expiry times like "15m", "7d", "1h"
    const expiryString = type === 'access' ? JWT_EXPIRY : JWT_REFRESH_EXPIRY;
    
    if (expiryString.endsWith('m')) {
      return parseInt(expiryString) * 60;
    }
    if (expiryString.endsWith('h')) {
      return parseInt(expiryString) * 3600;
    }
    if (expiryString.endsWith('d')) {
      return parseInt(expiryString) * 86400;
    }
    
    return 900; // Default 15 minutes in seconds
  }
}
