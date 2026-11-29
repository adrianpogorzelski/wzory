import type { FormApi } from './form';

// pola i fragmenty widoczne tylko przy określonym wyborze:
// data-show-when="pole=a,b" albo "pole=a;inne=b" (wszystkie warunki naraz)
export function applyConditions(form: FormApi) {
  document.querySelectorAll<HTMLElement>('[data-show-when]').forEach((el) => {
    const show = el.dataset.showWhen!.split(';').every((condition) => {
      const [name, values] = condition.split('=');
      return values.split(',').includes(form.read(name));
    });

    el.classList.toggle('hidden', !show);
    el.querySelectorAll<HTMLInputElement>('input, select').forEach((input) => {
      input.disabled = !show;
    });
  });
}