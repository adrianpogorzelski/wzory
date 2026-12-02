import { describe, expect, it } from 'vitest';
import { calculators } from '../src/utils/calculators';

const termination = calculators['termination-notice'];
const run = (values: Record<string, string>) => termination((name) => values[name] ?? '');
const base = { 'auto-notice': 'yes', 'contract-type': 'indefinite' };

describe('termination-notice', () => {
  it('nic nie robi, gdy wyliczanie jest wyłączone', () => {
    expect(run({ ...base, 'auto-notice': 'no' })).toEqual({});
  });

  it.each([
    ['staż ok. 1,5 roku: 1 miesiąc', '2026-02-17', '2024-08-01', 'm1', '2026-03-31'],
    ['staż powyżej 5 lat: 3 miesiące', '2026-01-18', '2021-01-01', 'm3', '2026-04-30'],
    ['próg 3 lat przekroczony w trakcie wypowiedzenia', '2024-12-21', '2022-02-01', 'm3', '2025-03-31'],
    ['staż poniżej 6 miesięcy: 2 tygodnie, koniec w sobotę', '2026-03-11', '2026-01-15', 'w2', '2026-03-28'],
    ['wypowiedzenie złożone w niedzielę', '2026-01-18', '2025-12-01', 'w2', '2026-02-07'],
  ])('%s', (_opis, delivery, start, expectedNotice, expectedEnd) => {
    const result = run({ ...base, date: delivery, 'contract-date': start });
    expect(result.set?.['notice-regular']).toBe(expectedNotice);
    expect(result.set?.['end-date']).toBe(expectedEnd);
  });

  it('pole „Zatrudniony od” ma pierwszeństwo przed datą umowy', () => {
    const result = run({
      ...base,
      date: '2026-02-17',
      'contract-date': '2025-12-01',
      'tenure-start': '2021-01-01',
    });
    expect(result.set?.['notice-regular']).toBe('m3');
    expect(result.set?.['end-date']).toBe('2026-05-31');
  });

  describe('umowa na okres próbny', () => {
    const probation = { 'auto-notice': 'yes', 'contract-type': 'probation', date: '2026-03-09' };

    it.each([
      ['w1', '2026-03-21'],
      ['w2', '2026-03-28'],
    ])('okres %s kończy się %s', (notice, end) => {
      expect(run({ ...probation, 'notice-probation': notice }).set?.['end-date']).toBe(end);
    });

    it('3 dni robocze: nie liczy, prosi o datę ręczną', () => {
      const result = run({ ...probation, 'notice-probation': 'd3' });
      expect(result.set).toEqual({ 'end-date': '' });
      expect(result.output?.['notice-summary']).toMatch(/ręcznie/);
    });
  });

  it('brak dat: komunikat zamiast wyniku', () => {
    const result = run({ ...base, date: '' });
    expect(result.set).toBeUndefined();
    expect(result.output?.['notice-summary']).toBeTruthy();
  });

  it('data umowy późniejsza niż złożenia: ostrzeżenie', () => {
    const result = run({ ...base, date: '2026-02-17', 'contract-date': '2026-03-01' });
    expect(result.set).toBeUndefined();
  });

  // niezmienniki: sprawdzają każdy dzień roku, a nie pojedyncze przykłady
  const iso = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const parse = (s: string) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  };

  const everyDayOf2026 = Array.from({ length: 365 }, (_, i) => new Date(2026, 0, 1 + i));

  it('świeża umowa: 2 tygodnie, koniec zawsze w sobotę', () => {
    for (const day of everyDayOf2026) {
      const result = run({ ...base, date: iso(day), 'contract-date': iso(day) });
      expect(result.set?.['notice-regular'], iso(day)).toBe('w2');
      expect(parse(result.set!['end-date']).getDay(), iso(day)).toBe(6);
    }
  });

  it('długi staż: 3 miesiące, koniec zawsze w ostatnim dniu miesiąca', () => {
    for (const day of everyDayOf2026) {
      const result = run({ ...base, date: iso(day), 'contract-date': '2015-01-01' });
      expect(result.set?.['notice-regular'], iso(day)).toBe('m3');
      const end = parse(result.set!['end-date']);
      const nextDay = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
      expect(nextDay.getDate(), iso(day)).toBe(1);
    }
  });
});