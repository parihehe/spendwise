const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const app = require('../src/app');
const Expense = require('../src/models/Expense');

let mongod;
beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});
afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});
afterEach(() => Expense.deleteMany({}));

const valid = { title: 'Lunch', amount: 120.5, category: 'Food' };

describe('POST /api/expenses', () => {
  it('creates an expense', async () => {
    const res = await request(app).post('/api/expenses').send(valid);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(valid);
    expect(await Expense.countDocuments()).toBe(1);
  });
  it('rejects missing title', async () => {
    const res = await request(app).post('/api/expenses').send({ amount: 10 });
    expect(res.status).toBe(400);
    expect(res.body.errors[0].field).toBe('title');
  });
  it('rejects non-positive amount', async () => {
    const res = await request(app).post('/api/expenses').send({ ...valid, amount: -5 });
    expect(res.status).toBe(400);
  });
  it('rejects unknown category', async () => {
    const res = await request(app).post('/api/expenses').send({ ...valid, category: 'Nope' });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/expenses', () => {
  it('lists and filters by category', async () => {
    await Expense.create([valid, { title: 'Bus', amount: 20, category: 'Transport' }]);
    const all = await request(app).get('/api/expenses');
    expect(all.body).toHaveLength(2);
    const food = await request(app).get('/api/expenses?category=Food');
    expect(food.body).toHaveLength(1);
    expect(food.body[0].title).toBe('Lunch');
  });
  it('returns 400 for malformed id and 404 for missing id', async () => {
    expect((await request(app).get('/api/expenses/abc')).status).toBe(400);
    expect((await request(app).get(`/api/expenses/${new mongoose.Types.ObjectId()}`)).status).toBe(404);
  });
});

describe('PUT/DELETE /api/expenses/:id', () => {
  it('updates only supplied fields', async () => {
    const e = await Expense.create(valid);
    const res = await request(app).put(`/api/expenses/${e._id}`).send({ amount: 99 });
    expect(res.status).toBe(200);
    expect(res.body.amount).toBe(99);
    expect(res.body.title).toBe('Lunch');
  });
  it('deletes an expense', async () => {
    const e = await Expense.create(valid);
    expect((await request(app).delete(`/api/expenses/${e._id}`)).status).toBe(204);
    expect(await Expense.countDocuments()).toBe(0);
  });
});

describe('GET /api/expenses/summary', () => {
  it('totals by category', async () => {
    await Expense.create([valid, { title: 'Dinner', amount: 80, category: 'Food' }, { title: 'Bus', amount: 20, category: 'Transport' }]);
    const res = await request(app).get('/api/expenses/summary');
    expect(res.body.total).toBe(220.5);
    expect(res.body.byCategory[0]).toMatchObject({ category: 'Food', total: 200.5, count: 2 });
  });
});
