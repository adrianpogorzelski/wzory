import { declineName, guessGender, type Case } from '../../utils/inflect';
import type { FormApi } from './form';

// zapamiętaj tekst z markdownu jako wartość domyślną (placeholdery)
export function rememberFallbacks() {
  document.querySelectorAll<HTMLElement>('[data-field], [data-honorific], [data-gender]').forEach((el) => {
    el.dataset.fallback = el.textContent ?? '';
  });
  document.querySelectorAll<HTMLElement>('[data-list]').forEach((ul) => {
    ul.dataset.fallback = ul.querySelector('li')?.textContent ?? '';
  });
}

function renderFields(form: FormApi) {
  document.querySelectorAll<HTMLElement>('[data-field]').forEach((el) => {
    const id = el.dataset.field!;
    const input = form.field(id);
    if (!input) return;

    let value = input.type === 'date' && input.value
      ? new Date(input.value + 'T00:00:00').toLocaleDateString('pl-PL')
      : input.value.trim();

    const grammaticalCase = el.dataset.case as Case | undefined;
    if (value && grammaticalCase) {
      value = declineName(value, form.genderOf(id) ?? guessGender(value), grammaticalCase);
    }

    el.textContent = value || el.dataset.fallback || '';
  });
}

function renderGenderTexts(form: FormApi) {
  // starszy zapis: panią/pana
  document.querySelectorAll<HTMLElement>('[data-honorific]').forEach((el) => {
    const gender = form.genderOf(el.dataset.honorific!);
    el.textContent = gender ? (gender === 'f' ? 'panią' : 'pana') : el.dataset.fallback || '';
  });

  // tekst zależny od płci: data-gender + data-m / data-f
  document.querySelectorAll<HTMLElement>('[data-gender]').forEach((el) => {
    const gender = form.genderOf(el.dataset.gender!);
    const text = gender === 'f' ? el.dataset.f : gender === 'm' ? el.dataset.m : undefined;
    el.textContent = text ?? el.dataset.fallback ?? '';
  });
}

// tekst zależny od przełącznika: data-choice + atrybut o nazwie wybranej wartości
function renderChoices(form: FormApi) {
  document.querySelectorAll<HTMLElement>('[data-choice]').forEach((el) => {
    const value = form.read(el.dataset.choice!);
    const text = value ? el.dataset[value] : undefined;
    if (text) el.textContent = text;
  });
}

// listy: jedna pozycja na wpisaną wartość
function renderLists(form: FormApi) {
  document.querySelectorAll<HTMLElement>('[data-list]').forEach((ul) => {
    const values = [...form.el.querySelectorAll<HTMLInputElement>(`input[name="${ul.dataset.list}"]`)]
      .map((input) => input.value.trim())
      .filter(Boolean);

    const items = values.length ? values : [ul.dataset.fallback ?? ''];
    ul.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        if (!values.length) li.dataset.empty = 'true';
        return li;
      })
    );
  });
}

export function renderPreview(form: FormApi) {
  renderFields(form);
  renderGenderTexts(form);
  renderChoices(form);
  renderLists(form);
}