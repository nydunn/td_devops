import { createApp } from './app';
import { createPool } from './db';
import { PgTodoRepository } from './pg-repository';

const port = Number(process.env.PORT ?? 3000);
const app = createApp(new PgTodoRepository(createPool()));

app.listen(port, () => {
  console.log(`API démarrée sur http://localhost:${port}`);
});
