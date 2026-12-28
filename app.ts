import express, { type Request, type Response, type NextFunction } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { db } from './db.js';
import { signedIn, can, outletScope, secret } from './auth.js';

export const app = express();
app.use(express.json());
const api = express.Router();
app.use('/api/v1', api);

const text = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const bad = (res: Response) => res.status(400).json({ error: 'invalid input' });
const notFound = (res: Response) => res.status(404).json({ error: 'not found' });

// Returns the outlet only if this user is allowed to see it
const findOutlet = (req: Request) =>
  db.outlet.findFirst({ where: { AND: [{ id: String(req.params.outletId) }, outletScope(req.staff)] } });

api.post('/auth/login', async (req, res) => {
  const { login, password } = req.body ?? {};
  if (!text(login) || !text(password)) return bad(res);
  const staff = await db.staff.findUnique({ where: { login } });
  if (!staff?.active || !(await argon2.verify(staff.passwordHash, password))) {
    return res.status(401).json({ error: 'wrong login or password' });
  }
  res.json({ token: jwt.sign({ sub: staff.id }, secret(), { expiresIn: '8h' }) });
});

api.use(signedIn);

api.get('/outlets', can('outlet:read'), async (req, res) => {
  res.json(await db.outlet.findMany({ where: outletScope(req.staff) }));
});

api.get('/outlets/:outletId', can('outlet:read'), async (req, res) => {
  const outlet = await findOutlet(req);
  return outlet ? res.json(outlet) : notFound(res);
});

api.post('/outlets', can('outlet:create'), async (req, res) => {
  const { code, name } = req.body ?? {};
  if (!text(code) || !text(name)) return bad(res);
  res.status(201).json(await db.outlet.create({ data: { code, name, companyId: req.staff.companyId } }));
});

api.get('/outlets/:outletId/stations', can('station:read'), async (req, res) => {
  const outlet = await findOutlet(req);
  if (!outlet) return notFound(res);
  res.json(await db.station.findMany({ where: { outletId: outlet.id, companyId: req.staff.companyId } }));
});

api.post('/outlets/:outletId/stations', can('station:create'), async (req, res) => {
  const outlet = await findOutlet(req);
  if (!outlet) return notFound(res);
  const { name } = req.body ?? {};
  if (!text(name)) return bad(res);
  res.status(201).json(await db.station.create({ data: { name, outletId: outlet.id, companyId: outlet.companyId } }));
});

api.get('/staff', can('staff:read'), async (req, res) => {
  const { companyId, role, outletId } = req.staff;
  res.json(await db.staff.findMany({
    where: { companyId, ...(role === 'ADMIN' ? {} : { outletId: outletId ?? 'none' }) },
    select: { id: true, login: true, role: true, outletId: true, active: true },
  }));
});

api.post('/staff', can('staff:create'), async (req, res) => {
  const { login, password, role, outletId } = req.body ?? {};
  if (!text(login) || !text(password) || !Object.values(Role).includes(role)) return bad(res);
  if (role !== 'ADMIN') {
    if (!text(outletId)) return bad(res);
    const outlet = await db.outlet.findFirst({ where: { id: outletId, companyId: req.staff.companyId } });
    if (!outlet) return notFound(res);
  }
  const staff = await db.staff.create({
    data: {
      login, role,
      outletId: role === 'ADMIN' ? null : outletId,
      companyId: req.staff.companyId,
      passwordHash: await argon2.hash(password, { type: argon2.argon2id }),
    },
  });
  res.status(201).json({ id: staff.id, login: staff.login, role: staff.role });
});

app.use((err: { code?: string; status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  if (err.code === 'P2002') return res.status(409).json({ error: 'already exists' });
  if (err.status === 400) return bad(res);
  console.error(err);
  res.status(500).json({ error: 'server error' });
});
