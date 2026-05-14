import { v4 as uuidv4 } from 'uuid';
import bcryptjs from 'bcryptjs';
import db from '../db';

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserCredentials {
  username: string;
  email: string;
  password: string;
}

export interface UserWithPassword extends User {
  password: string;
}

const saltRounds = 10;

export class UserService {
  static async create(credentials: UserCredentials): Promise<User> {
    const id = uuidv4();
    const now = new Date().toISOString();
    const hashedPassword = await bcryptjs.hash(credentials.password, saltRounds);

    try {
      const stmt = db.prepare(`
        INSERT INTO users (id, username, email, password, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      stmt.run(id, credentials.username, credentials.email, hashedPassword, now, now);

      return {
        id,
        username: credentials.username,
        email: credentials.email,
        createdAt: now,
        updatedAt: now
      };
    } catch (error: any) {
      if (error.message.includes('UNIQUE')) {
        if (error.message.includes('username')) {
          throw new Error('Username already exists');
        }
        if (error.message.includes('email')) {
          throw new Error('Email already exists');
        }
      }
      throw error;
    }
  }

  static findByEmail(email: string): UserWithPassword | null {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as UserWithPassword | undefined || null;
  }

  static findByUsername(username: string): UserWithPassword | null {
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    return stmt.get(username) as UserWithPassword | undefined || null;
  }

  static findById(id: string): User | null {
    const stmt = db.prepare('SELECT id, username, email, createdAt, updatedAt FROM users WHERE id = ?');
    return stmt.get(id) as User | undefined || null;
  }

  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcryptjs.compare(plainPassword, hashedPassword);
  }

  static async authenticate(emailOrUsername: string, password: string): Promise<User | null> {
    const user = this.findByEmail(emailOrUsername) || this.findByUsername(emailOrUsername);

    if (!user) {
      return null;
    }

    const isValid = await this.verifyPassword(password, user.password);
    if (!isValid) {
      return null;
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }
}

export class RefreshTokenService {
  static create(userId: string, expiresAt: string): string {
    const id = uuidv4();
    const token = uuidv4();
    const now = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO refresh_tokens (id, userId, token, expiresAt, createdAt)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(id, userId, token, expiresAt, now);

    return token;
  }

  static verify(userId: string, token: string): boolean {
    const stmt = db.prepare(`
      SELECT id FROM refresh_tokens
      WHERE userId = ? AND token = ? AND expiresAt > ?
    `);

    const result = stmt.get(userId, token, new Date().toISOString());
    return !!result;
  }

  static revoke(userId: string, token: string): void {
    const stmt = db.prepare('DELETE FROM refresh_tokens WHERE userId = ? AND token = ?');
    stmt.run(userId, token);
  }

  static revokeAll(userId: string): void {
    const stmt = db.prepare('DELETE FROM refresh_tokens WHERE userId = ?');
    stmt.run(userId);
  }
}
