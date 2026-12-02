import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { Pool } from 'pg';
import { createApp } from '../../src/app';
import { createPool } from '../../src/db';
import { PgTodoRepository } from '../../src/pg-repository';
import { startServer } from '../helpers';

// Prérequis : base migrée (npm run db:migrate) et DATABASE_URL définie.
describe('API des tâches (PostgreSQL)', () => {
  let pool: Pool;
  let baseUrl: string;
  let close: () => Promise<void>;

  beforeAll(() => {
    pool = createPool();
  });

  afterAll(async () => {
    await pool.end();
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE todos RESTART IDENTITY');
    ({ baseUrl, close } = await startServer(createApp(new PgTodoRepository(pool))));
  });

  afterEach(async () => {
    await close();
  });

  it('GET /health renvoie 200 quand la base répond', async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
  });

  it('POST /todos écrit la tâche en base', async () => {
    const res = await fetch(`${baseUrl}/todos`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: 'Tester avec une vraie base' }),
    });
    expect(res.status).toBe(201);

    const { rows } = await pool.query('SELECT title, done FROM todos');
    expect(rows).toEqual([{ title: 'Tester avec une vraie base', done: false }]);
  });

  it('PATCH /todos/:id/done met à jour la base', async () => {
    await pool.query("INSERT INTO todos (title) VALUES ('A terminer')");
    const res = await fetch(`${baseUrl}/todos/1/done`, { method: 'PATCH' });
    expect(res.status).toBe(200);

    const { rows } = await pool.query('SELECT done FROM todos WHERE id = 1');
    expect(rows[0]?.done).toBe(true);
  });

  it('la base est vide au début de chaque test', async () => {
    const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM todos');
    expect(rows[0]?.n).toBe(0);
  });
});
