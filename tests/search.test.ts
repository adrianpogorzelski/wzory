import { describe, expect, it } from 'vitest';
import { normalize, search, type SearchItem } from '../src/utils/search';

const items: SearchItem[] = [
  { title: 'Upoważnienie do odbioru dokumentów', description: 'Dla osoby trzeciej.', categories: ['Administracja'], url: '/dokumenty/a' },
  { title: 'Wypowiedzenie umowy o pracę', description: 'Składane przez pracownika.', categories: ['Prawo pracy'], url: '/dokumenty/b' },
  { title: 'Zgoda na wyjazd dziecka', description: 'Zgoda rodziców na wyjazd za granicę.', categories: ['Notarialne'], url: '/dokumenty/c' },
  { title: 'Oświadczenie', description: 'Zawiera zgodę, ale nie w tytule.', categories: ['Inne'], url: '/dokumenty/d' },
];

describe('search', () => {
  it('normalize usuwa polskie znaki i wielkość liter', () => {
    expect(normalize('Łódź, ŻÓŁĆ')).toBe('lodz, zolc');
  });

  it('znajduje odmienione formy', () => {
    expect(search(items, 'umowy').map((i) => i.url)).toEqual(['/dokumenty/b']);
    expect(search(items, 'wypowiedzenia pracy').map((i) => i.url)).toEqual(['/dokumenty/b']);
  });

  it('wymaga wszystkich wpisanych słów', () => {
    expect(search(items, 'umowy wyjazd')).toEqual([]);
  });

  it('trafienie w tytule jest wyżej niż w opisie', () => {
    expect(search(items, 'zgod').map((i) => i.url)).toEqual(['/dokumenty/c', '/dokumenty/d']);
  });

  it('pusty ciąg nic nie zwraca', () => {
    expect(search(items, '   ')).toEqual([]);
  });
});