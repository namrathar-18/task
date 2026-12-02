const request = require('supertest');
const createApp = require('../app');

describe('Task API', () => {
  let app;
  beforeEach(() => { app = createApp(); });

  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/tasks starts empty', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST creates a task', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'Learn Jenkins' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: 1, title: 'Learn Jenkins', done: false });
  });

  test('POST trims title', async () => {
    const res = await request(app).post('/api/tasks').send({ title: '  hello  ' });
    expect(res.body.title).toBe('hello');
  });

  test('POST rejects empty title', async () => {
    const res = await request(app).post('/api/tasks').send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  test('POST rejects missing title', async () => {
    const res = await request(app).post('/api/tasks').send({});
    expect(res.status).toBe(400);
  });

  test('GET lists created tasks', async () => {
    await request(app).post('/api/tasks').send({ title: 'A' });
    await request(app).post('/api/tasks').send({ title: 'B' });
    const res = await request(app).get('/api/tasks');
    expect(res.body).toHaveLength(2);
  });

  test('PUT marks task done', async () => {
    await request(app).post('/api/tasks').send({ title: 'A' });
    const res = await request(app).put('/api/tasks/1').send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
  });

  test('PUT unknown task returns 404', async () => {
    const res = await request(app).put('/api/tasks/99').send({ done: true });
    expect(res.status).toBe(404);
  });

  test('DELETE removes a task', async () => {
    await request(app).post('/api/tasks').send({ title: 'A' });
    const del = await request(app).delete('/api/tasks/1');
    expect(del.status).toBe(204);
    const list = await request(app).get('/api/tasks');
    expect(list.body).toEqual([]);
  });

  test('DELETE unknown task returns 404', async () => {
    const res = await request(app).delete('/api/tasks/99');
    expect(res.status).toBe(404);
  });

  test('serves the frontend page', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Task Manager');
  });
});
