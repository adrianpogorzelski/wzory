import type { FormApi } from './form';

// przed wydrukiem puste miejsca zamieniamy na linie do wpisania ręcznie, po wydruku przywracamy podgląd
export function setupPrintBlanks(form: FormApi, update: () => void) {
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll<HTMLElement>('[data-field]').forEach((el) => {
      const input = form.field(el.dataset.field!);
      if (input && !input.value.trim()) {
        el.textContent = '\u00A0';
        el.classList.add('print-blank');
      }
    });

    document.querySelectorAll<HTMLElement>('[data-honorific]').forEach((el) => {
      if (!form.genderOf(el.dataset.honorific!)) el.textContent = 'panią/pana';
    });

    // nieustalona płeć: obie formy do ręcznego skreślenia
    document.querySelectorAll<HTMLElement>('[data-gender]').forEach((el) => {
      if (!form.genderOf(el.dataset.gender!)) {
        el.textContent = el.dataset.print ?? `${el.dataset.f}/${el.dataset.m}`;
      }
    });

    // pusta lista: jedna linia do wpisania
    document.querySelectorAll<HTMLElement>('li[data-empty]').forEach((li) => {
      const blank = document.createElement('span');
      blank.className = 'print-blank';
      blank.textContent = '\u00A0';
      li.replaceChildren(blank);
    });
  });

  window.addEventListener('afterprint', () => {
    document.querySelectorAll('.print-blank').forEach((el) => el.classList.remove('print-blank'));
    update();
  });
}