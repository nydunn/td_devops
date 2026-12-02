export const TITLE_MAX_LENGTH = 120;

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export type TitleValidation = { ok: true; title: string } | { ok: false; error: string };

/** Vérifie et normalise le titre d'une tâche. */
export function validateTitle(input: unknown): TitleValidation {
  if (typeof input !== 'string') {
    return { ok: false, error: 'Le titre doit être une chaîne de caractères.' };
  }
  const title = input.trim();
  if (title.length === 0) {
    return { ok: false, error: 'Le titre est obligatoire.' };
  }
  if (title.length > TITLE_MAX_LENGTH) {
    return { ok: false, error: `Le titre dépasse ${TITLE_MAX_LENGTH} caractères.` };
  }
  return { ok: true, title };
}
