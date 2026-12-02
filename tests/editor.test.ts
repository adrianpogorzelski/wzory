// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createFormApi } from '../src/scripts/editor/form';
import { applyConditions } from '../src/scripts/editor/conditions';
import { rememberFallbacks, renderPreview } from '../src/scripts/editor/render';

function setup(html: string) {
  document.body.innerHTML = html;
  return createFormApi(document.getElementById('document-form') as HTMLFormElement);
}

describe('warunki widoczności', () => {
  it('pole pojawia się dopiero, gdy spełnione są wszystkie warunki', () => {
    const form = setup(`
      <form id="document-form">
        <input type="checkbox" name="auto" checked>
        <input type="radio" name="kind" value="a" checked>
        <input type="radio" name="kind" value="b">
        <div id="target" data-show-when="auto=yes;kind=b"><input name="x"></div>
      </form>`);
    const target = document.getElementById('target')!;

    applyConditions(form);
    expect(target.classList.contains('hidden')).toBe(true);

    (document.querySelector('input[value="b"]') as HTMLInputElement).checked = true;
    applyConditions(form);
    expect(target.classList.contains('hidden')).toBe(false);
  });
});

describe('podgląd', () => {
  it('odmienia nazwisko w bierniku i dobiera formę zależną od płci', () => {
    const form = setup(`
      <form id="document-form">
        <input name="person" value="Anna Nowak">
        <select name="person__gender"><option value="">auto</option></select>
      </form>
      <span data-field="person" data-case="acc">[osoba]</span>
      <span data-gender="person" data-m="pana" data-f="panią">[forma]</span>`);

    rememberFallbacks();
    renderPreview(form);

    expect(document.querySelector('[data-field]')!.textContent).toBe('Annę Nowak');
    expect(document.querySelector('[data-gender]')!.textContent).toBe('panią');
  });
});