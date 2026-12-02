import { describe, expect, it } from 'vitest';
import { TITLE_MAX_LENGTH, validateTitle } from '../../src/todo';

describe('validateTitle', () => {
  it('accepte un titre et retire les espaces autour', () => {
    expect(validateTitle('  Préparer le TP  ')).toEqual({ ok: true, title: 'Préparer le TP' });
  });

  it('refuse un titre vide', () => {
    expect(validateTitle('   ').ok).toBe(false);
  });

  it('refuse une valeur qui n’est pas une chaîne', () => {
    expect(validateTitle(42).ok).toBe(false);
  });

  it('accepte un titre de longueur maximale', () => {
    expect(validateTitle('a'.repeat(TITLE_MAX_LENGTH)).ok).toBe(true);
  });

  it('refuse un titre trop long', () => {
    expect(validateTitle('a'.repeat(TITLE_MAX_LENGTH + 1)).ok).toBe(false);
  });
});
