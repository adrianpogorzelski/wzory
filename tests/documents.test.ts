import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { calculators } from '../src/utils/calculators';

const DIR = 'src/documents';
const files = readdirSync(DIR).filter((f) => f.endsWith('.md'));

interface Field {
  id: string;
  type?: string;
  group?: string;
  optional?: boolean;
  showWhen?: string;
  options?: { value: string }[];
}
interface Group {
  id: string;
  showWhen?: string;
}

const values = (html: string, attr: string) =>
  [...html.matchAll(new RegExp(`\\b${attr}="([^"]*)"`, 'g'))].map((m) => m[1]);

describe.each(files)('dokument %s', (file) => {
  const { data, content } = matter(readFileSync(join(DIR, file), 'utf8'));
  const fields: Field[] = data.fields ?? [];
  const groups: Group[] = data.groups ?? [];
  const byId = new Map(fields.map((f) => [f.id, f]));

  // wartości dozwolone w warunku "pole=a,b"
  const allowedFor = (field: Field) =>
    field.type === 'checkbox' ? ['yes', 'no'] : (field.options ?? []).map((o) => o.value);

  function conditionErrors(condition: string): string[] {
    const errors: string[] = [];
    for (const part of condition.split(';')) {
      const [name, list] = part.split('=');
      const target = byId.get(name);
      if (!target) {
        errors.push(`"${part}": brak pola "${name}"`);
        continue;
      }
      for (const value of list.split(',')) {
        if (!allowedFor(target).includes(value)) errors.push(`"${part}": "${value}" nie jest opcją pola "${name}"`);
      }
    }
    return errors;
  }

  it('nazwa pliku nadaje się na adres URL', () => {
    expect(file).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*\.md$/);
  });

  it('identyfikatory pól są unikalne', () => {
    const ids = fields.map((f) => f.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('pola wskazują istniejące grupy', () => {
    const groupIds = new Set(groups.map((g) => g.id));
    expect(fields.filter((f) => f.group && !groupIds.has(f.group)).map((f) => f.id)).toEqual([]);
  });

  it('przełączniki mają poprawne opcje (wartość = klucz data-*)', () => {
    for (const field of fields.filter((f) => f.type === 'choice')) {
      const options = (field.options ?? []).map((o) => o.value);
      expect(options.length, `${field.id}: min. 2 opcje`).toBeGreaterThanOrEqual(2);
      expect(new Set(options).size, `${field.id}: powtórzona wartość`).toBe(options.length);
      for (const value of options) expect(value, `${field.id}: ${value}`).toMatch(/^[a-z][a-z0-9]*$/);
    }
  });

  it('warunki showWhen (pola i grupy) są poprawne', () => {
    const conditions = [...fields, ...groups].map((x) => x.showWhen).filter(Boolean) as string[];
    expect(conditions.flatMap(conditionErrors)).toEqual([]);
  });

  it('kalkulator istnieje', () => {
    if (data.calculator) expect(calculators).toHaveProperty(data.calculator);
  });

  describe('treść', () => {
    it('data-field wskazuje pole tekstowe, daty lub osoby', () => {
      const bad = values(content, 'data-field').filter((id) => !['text', 'date', 'person', undefined].includes(byId.get(id)?.type) || !byId.has(id));
      expect(bad).toEqual([]);
    });

    it('data-choice ma tekst dla każdej opcji przełącznika', () => {
      const errors: string[] = [];
      for (const [tag, id] of [...content.matchAll(/<[^>]*\bdata-choice="([^"]+)"[^>]*>/g)].map((m) => [m[0], m[1]])) {
        const field = byId.get(id);
        if (field?.type !== 'choice') {
          errors.push(`${id}: to nie jest przełącznik`);
          continue;
        }
        for (const option of field.options ?? []) {
          if (!tag.includes(`data-${option.value}=`)) errors.push(`${id}: brak data-${option.value}`);
        }
      }
      expect(errors).toEqual([]);
    });

    it('data-gender i data-honorific wskazują pole osoby', () => {
      const ids = [...values(content, 'data-gender'), ...values(content, 'data-honorific')];
      expect(ids.filter((id) => byId.get(id)?.type !== 'person')).toEqual([]);
    });

    it('data-list wskazuje pole listy', () => {
      expect(values(content, 'data-list').filter((id) => byId.get(id)?.type !== 'list')).toEqual([]);
    });

    it('data-show-when w treści jest poprawne', () => {
      expect(values(content, 'data-show-when').flatMap(conditionErrors)).toEqual([]);
    });

    it('każde pole tekstowe jest użyte w treści (poza opcjonalnymi)', () => {
      const used = new Set([...values(content, 'data-field'), ...values(content, 'data-list')]);
      const unused = fields
        .filter((f) => ['text', 'date', 'person', 'list'].includes(f.type ?? 'text') && !f.optional)
        .filter((f) => !used.has(f.id))
        .map((f) => f.id);
      expect(unused).toEqual([]);
    });

    it('HTML nie jest wcięty po pustej linii (to byłby blok kodu)', () => {
      expect(content).not.toMatch(/\n[ \t]*\n( {4,}|\t)\S/);
    });
  });
});