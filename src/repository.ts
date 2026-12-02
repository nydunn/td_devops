import type { Todo } from './todo';

/** Accès aux tâches, indépendant du stockage (mémoire ou PostgreSQL). */
export interface TodoRepository {
  list(): Promise<Todo[]>;
  create(title: string): Promise<Todo>;
  markDone(id: number): Promise<Todo | undefined>;
  /** Vérifie que le stockage répond. */
  ping(): Promise<void>;
}

/** Implémentation en mémoire, utilisée par les tests unitaires. */
export class InMemoryTodoRepository implements TodoRepository {
  private todos: Todo[] = [];
  private nextId = 1;
  private available = true;

  async list(): Promise<Todo[]> {
    return this.todos.map((t) => ({ ...t }));
  }

  async create(title: string): Promise<Todo> {
    const todo: Todo = { id: this.nextId++, title, done: false };
    this.todos.push(todo);
    return { ...todo };
  }

  async markDone(id: number): Promise<Todo | undefined> {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) return undefined;
    todo.done = true;
    return { ...todo };
  }

  async ping(): Promise<void> {
    if (!this.available) throw new Error('Stockage indisponible');
  }

  /** Permet aux tests de simuler une panne du stockage. */
  setAvailable(available: boolean): void {
    this.available = available;
  }
}
