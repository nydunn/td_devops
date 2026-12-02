/* global process, console */
// Applique dans l'ordre les fichiers SQL du dossier migrations/.
// Usage : DATABASE_URL=postgres://… npm run db:migrate
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL est absente : impossible de migrer.');
  process.exit(1);
}

const dir = join(import.meta.dirname, '..', 'migrations');
const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  for (const file of files) {
    const sql = await readFile(join(dir, file), 'utf8');
    await client.query(sql);
    console.log(`Migration appliquée : ${file}`);
  }
} finally {
  await client.end();
}
