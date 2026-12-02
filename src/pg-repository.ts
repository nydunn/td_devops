import type { Pool } from 'pg';
import type { Todo } from './todo';
import type { TodoRepository } from './repository';

type TodoRow = {
  id: number;
  title: string;
  done: boolean;
};

const toTodo = (row: TodoRow): Todo => ({ id: row.id, title: row.title, done: row.done });

/** Implémentation PostgreSQL, testée par les tests d'intégration. */
export class PgTodoRepository implements TodoRepository {
  constructor(private readonly pool: Pool) {}

  async list(): Promise<Todo[]> {
    const { rows } = await this.pool.query<TodoRow>('SELECT id, title, done FROM todos ORDER BY id');
    return rows.map(toTodo);
  }

  async create(title: string): Promise<Todo> {
    const { rows } = await this.pool.query<TodoRow>(
      'INSERT INTO todos (title) VALUES ($1) RETURNING id, title, done',
      [title],
    );
    return toTodo(rows[0]!);
  }

  async markDone(id: number): Promise<Todo | undefined> {
    const { rows } = await this.pool.query<TodoRow>(
      'UPDATE todos SET done = TRUE WHERE id = $1 RETURNING id, title, done',
      [id],
    );
    return rows[0] ? toTodo(rows[0]) : undefined;
  }

  async ping(): Promise<void> {
    await this.pool.query('SELECT 1');
  }
}
