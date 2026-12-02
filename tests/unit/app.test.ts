import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app';
import { InMemoryTodoRepository } from '../../src/repository';
import { startServer } from '../helpers';

describe('API des tâches (stockage en mémoire)', () => {
  let repo: InMemoryTodoRepository;
  let baseUrl: string;
  let close: () => Promise<void>;

  beforeEach(async () => {
    repo = new InMemoryTodoRepository();
    ({ baseUrl, close } = await startServer(createApp(repo)));
  });

  afterEach(async () => {
    await close();
  });

  const post = (path: string, body: unknown) =>
    fetch(`${baseUrl}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  it('GET /health renvoie 200 quand le stockage répond', async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok' });
  });

  it('GET /health renvoie 503 quand le stockage tombe', async () => {
    repo.setAvailable(false);
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(503);
  });

  it('POST /todos crée une tâche', async () => {
    const res = await post('/todos', { title: 'Écrire le workflow' });
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ id: 1, title: 'Écrire le workflow', done: false });
  });

  it('POST /todos refuse un titre invalide', async () => {
    const res = await post('/todos', { title: '' });
    expect(res.status).toBe(400);
  });

  it('GET /todos liste les tâches créées', async () => {
    await post('/todos', { title: 'A' });
    await post('/todos', { title: 'B' });
    const todos = await (await fetch(`${baseUrl}/todos`)).json();
    expect(todos).toHaveLength(2);
  });

  it('PATCH /todos/:id/done termine une tâche', async () => {
    await post('/todos', { title: 'A' });
    const res = await fetch(`${baseUrl}/todos/1/done`, { method: 'PATCH' });
    expect(res.status).toBe(200);
    expect((await res.json()).done).toBe(true);
  });

  it('PATCH /todos/:id/done renvoie 404 pour une tâche inconnue', async () => {
    const res = await fetch(`${baseUrl}/todos/999/done`, { method: 'PATCH' });
    expect(res.status).toBe(404);
  });

  it('PATCH /todos/:id/done renvoie 400 pour un identifiant invalide', async () => {
    const res = await fetch(`${baseUrl}/todos/abc/done`, { method: 'PATCH' });
    expect(res.status).toBe(400);
  });
});
