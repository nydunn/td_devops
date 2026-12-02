# todo-api — projet support du cours CI/CD

API REST minimale de gestion de tâches (Node.js, TypeScript, Express, PostgreSQL), utilisée par les TP du cours « CI/CD avec GitHub Actions ». Le dossier `.github/workflows/` est volontairement vide : c'est vous qui écrivez les workflows.

## Routes

| Méthode | Route | Effet |
| --- | --- | --- |
| `GET` | `/health` | `200` si la base répond, `503` sinon |
| `GET` | `/todos` | liste des tâches |
| `POST` | `/todos` | crée une tâche (`{ "title": "…" }`, 120 caractères max) |
| `PATCH` | `/todos/:id/done` | marque une tâche comme terminée |

## Scripts npm

| Script | Rôle |
| --- | --- |
| `npm run lint` | ESLint, zéro avertissement toléré |
| `npm run typecheck` | vérification des types (`tsc --noEmit`) |
| `npm test` | tests unitaires (Vitest, stockage en mémoire, sans base) |
| `npm test -- --coverage` | idem avec couverture ; échoue sous 80 % de lignes |
| `npm run db:migrate` | applique les fichiers de `migrations/` sur `DATABASE_URL` |
| `npm run test:integration` | tests d'intégration contre PostgreSQL (`DATABASE_URL` requise) |
| `npm run build` | compile `src/` vers `dist/` |
| `npm start` | lance l'API compilée |

## Démarrer en local

```bash
npm install                   # la première fois : génère package-lock.json, à commiter
docker compose up -d          # PostgreSQL local sur le port 5432
cp .env.example .env
export DATABASE_URL=postgres://app:app@localhost:5432/todos
npm run db:migrate
npm test
npm run test:integration
npm run build && npm start
```

## Organisation

```text
src/
  app.ts            routes HTTP (Express)
  todo.ts           validation du titre
  repository.ts     interface + stockage en mémoire (tests unitaires)
  pg-repository.ts  stockage PostgreSQL
  db.ts             pool de connexions (DATABASE_URL)
  server.ts         point d'entrée
migrations/         scripts SQL appliqués par db:migrate
scripts/migrate.mjs exécute les migrations
tests/unit/         tests sans base
tests/integration/  tests avec PostgreSQL
```

Node.js 22 ou plus (version de référence dans `.nvmrc`).
# td_devops
