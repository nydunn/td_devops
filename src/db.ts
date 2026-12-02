import { Pool } from 'pg';

/** Crée un pool de connexions à partir de DATABASE_URL. */
export function createPool(url = process.env.DATABASE_URL): Pool {
  if (!url) {
    throw new Error('DATABASE_URL est absente.');
  }
  const pool = new Pool({ connectionString: url });
  // Sans cet écouteur, une connexion inactive coupée par PostgreSQL (redémarrage,
  // arrêt, coupure réseau) émet un 'error' non géré qui arrête tout le processus.
  // Le pool écarte la connexion fautive et en ouvre une nouvelle à la requête suivante.
  pool.on('error', (err) => {
    console.error(`PostgreSQL : connexion inactive perdue (${err.message})`);
  });
  return pool;
}
