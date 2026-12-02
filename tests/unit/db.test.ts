import { afterEach, describe, expect, it, vi } from 'vitest';
import { createPool } from '../../src/db';

describe('createPool', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('refuse de démarrer sans DATABASE_URL', () => {
    expect(() => createPool('')).toThrow('DATABASE_URL est absente.');
  });

  it('ne fait pas planter le processus quand une connexion inactive est coupée', async () => {
    // Aucune connexion n'est ouverte tant qu'on n'exécute pas de requête.
    const pool = createPool('postgres://app:app@localhost:5432/todos');
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Sans écouteur 'error', emit() lèverait l'erreur (et Node arrêterait le processus).
    expect(() => pool.emit('error', new Error('terminating connection'))).not.toThrow();
    expect(log).toHaveBeenCalledOnce();

    await pool.end();
  });
});
