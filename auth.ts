import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { Staff, Role } from '@prisma/client';
import { db } from './db.js';

export function secret(): string {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error('JWT_SECRET is not set');
  return s;
}

// Which roles may do which action
export const PERMISSIONS = {
  'outlet:read': ['ADMIN', 'SHOP_MANAGER', 'COUNTER', 'KARKHANA', 'VIEWER'],
  'outlet:create': ['ADMIN'],
  'station:read': ['ADMIN', 'SHOP_MANAGER', 'COUNTER', 'KARKHANA', 'VIEWER'],
  'station:create': ['ADMIN', 'SHOP_MANAGER'],
  'staff:read': ['ADMIN', 'SHOP_MANAGER'],
  'staff:create': ['ADMIN'],
} satisfies Record<string, Role[]>;

export type Action = keyof typeof PERMISSIONS;

declare global {
  namespace Express {
    interface Request { staff: Staff }
  }
}

export async function signedIn(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '') ?? '';
  let id: string;
  try {
    id = (jwt.verify(token, secret()) as { sub: string }).sub;
  } catch {
    return res.status(401).json({ error: 'sign in required' });
  }
  const staff = await db.staff.findUnique({ where: { id } });
  if (!staff?.active) return res.status(401).json({ error: 'sign in required' });
  req.staff = staff;
  next();
}

export const can = (action: Action) => (req: Request, res: Response, next: NextFunction) => {
  if (!(PERMISSIONS[action] as Role[]).includes(req.staff.role)) {
    return res.status(403).json({ error: 'not allowed' });
  }
  next();
};

// The company always comes from the signed-in user, never from the request
export function outletScope(staff: Staff) {
  return {
    companyId: staff.companyId,
    ...(staff.role === 'ADMIN' ? {} : { id: staff.outletId ?? 'none' }),
  };
}
