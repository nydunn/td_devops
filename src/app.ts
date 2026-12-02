import express, { type Express } from 'express';
import type { TodoRepository } from './repository';
import { validateTitle } from './todo';

/** Construit l'application HTTP à partir d'un dépôt de tâches. */
export function createApp(repo: TodoRepository): Express {
  const app = express();
  app.use(express.json());

  app.get('/health', async (_req, res) => {
    try {
      await repo.ping();
      res.json({ status: 'ok' });
    } catch {
      res.status(503).json({ status: 'unavailable' });
    }
  });

  app.get('/todos', async (_req, res) => {
    res.json(await repo.list());
  });

  app.post('/todos', async (req, res) => {
    const result = validateTitle(req.body?.title);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json(await repo.create(result.title));
  });

  app.patch('/todos/:id/done', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Identifiant invalide.' });
      return;
    }
    const todo = await repo.markDone(id);
    if (!todo) {
      res.status(404).json({ error: 'Tâche introuvable.' });
      return;
    }
    res.json(todo);
  });

  return app;
}
