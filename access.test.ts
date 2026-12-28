import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import argon2 from 'argon2';
import type { Role } from '@prisma/client';
import { app } from '../src/app.js';
import { db } from '../src/db.js';

const roles: Role[] = ['ADMIN', 'SHOP_MANAGER', 'COUNTER', 'KARKHANA', 'VIEWER'];
const token: Partial<Record<Role, string>> = {};
let mine: string, sameCompanyOther: string, theirs: string;

const call = (role: Role, method: 'get' | 'post', url: string, body?: object) =>
  request(app)[method](`/api/v1${url}`).set('Authorization', `Bearer ${token[role]}`).send(body);

beforeAll(async () => {
  await db.station.deleteMany();
  await db.staff.deleteMany();
  await db.outlet.deleteMany();
  await db.company.deleteMany();

  const a = await db.company.create({ data: { name: 'Mishti Ghar' } });
  const b = await db.company.create({ data: { name: 'Other Sweets' } });
  mine = (await db.outlet.create({ data: { companyId: a.id, code: 'GH', name: 'Gariahat' } })).id;
  sameCompanyOther = (await db.outlet.create({ data: { companyId: a.id, code: 'SL', name: 'Salt Lake' } })).id;
  theirs = (await db.outlet.create({ data: { companyId: b.id, code: 'X1', name: 'Theirs' } })).id;

  const passwordHash = await argon2.hash('test-pass');
  for (const role of roles) {
    await db.staff.create({ data: { login: role, role, passwordHash, companyId: a.id, outletId: role === 'ADMIN' ? null : mine } });
    const res = await request(app).post('/api/v1/auth/login').send({ login: role, password: 'test-pass' });
    token[role] = res.body.token;
  }
});

afterAll(() => db.$disconnect());

describe('another company is "not found"', () => {
  for (const role of roles) {
    it(`${role} cannot see the other company's outlet or stations`, async () => {
      expect((await call(role, 'get', `/outlets/${theirs}`)).status).toBe(404);
      expect((await call(role, 'get', `/outlets/${theirs}/stations`)).status).toBe(404);
    });
  }
  it('admin cannot add a station or staff to the other company', async () => {
    expect((await call('ADMIN', 'post', `/outlets/${theirs}/stations`, { name: 'S1' })).status).toBe(404);
    expect((await call('ADMIN', 'post', '/staff', { login: 'x', password: 'p', role: 'COUNTER', outletId: theirs })).status).toBe(404);
  });
  it('the outlet list shows only own company', async () => {
    const ids = (await call('ADMIN', 'get', '/outlets')).body.map((o: { id: string }) => o.id);
    expect(ids).toHaveLength(2);
    expect(ids).not.toContain(theirs);
  });
  it('shop staff cannot open a different shop', async () => {
    expect((await call('COUNTER', 'get', `/outlets/${sameCompanyOther}`)).status).toBe(404);
  });
});

describe('each role can only do its allowed actions', () => {
  // [role, create outlet, create station, read staff, create staff]
  const table: [Role, number, number, number, number][] = [
    ['ADMIN', 201, 201, 200, 201],
    ['SHOP_MANAGER', 403, 201, 200, 403],
    ['COUNTER', 403, 403, 403, 403],
    ['KARKHANA', 403, 403, 403, 403],
    ['VIEWER', 403, 403, 403, 403],
  ];
  it.each(table)('%s', async (role, outlet, station, readStaff, createStaff) => {
    expect((await call(role, 'get', `/outlets/${mine}`)).status).toBe(200);
    expect((await call(role, 'get', `/outlets/${mine}/stations`)).status).toBe(200);
    expect((await call(role, 'post', '/outlets', { code: `N-${role}`, name: 'New' })).status).toBe(outlet);
    expect((await call(role, 'post', `/outlets/${mine}/stations`, { name: `St-${role}` })).status).toBe(station);
    expect((await call(role, 'get', '/staff')).status).toBe(readStaff);
    expect((await call(role, 'post', '/staff', { login: `new-${role}`, password: 'p', role: 'VIEWER', outletId: mine })).status).toBe(createStaff);
  });
  it('rejects a request with no token', async () => {
    expect((await request(app).get('/api/v1/outlets')).status).toBe(401);
  });
});
