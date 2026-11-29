import type { FormApi } from './form';

const maxOf = (list: HTMLElement) => Number(list.dataset.max ?? 8);

function syncList(list: HTMLElement) {
  const count = list.querySelectorAll('[data-list-row]').length;
  list.querySelector<HTMLButtonElement>('[data-list-add]')!.disabled = count >= maxOf(list);
}

// powtarzalne pola: „Dodaj kolejny” i usuwanie dodanych pozycji
export function setupLists(form: FormApi, onChange: () => void) {
  form.el.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    const add = target.closest<HTMLElement>('[data-list-add]');
    if (add) {
      const list = add.closest<HTMLElement>('[data-list-field]')!;
      const rows = list.querySelector<HTMLElement>('[data-list-rows]')!;
      if (rows.children.length >= maxOf(list)) return;

      const row = rows.firstElementChild!.cloneNode(true) as HTMLElement;
      const input = row.querySelector('input')!;
      input.value = '';
      row.querySelector('[data-list-remove]')?.classList.remove('hidden');
      rows.append(row);
      input.focus();
      syncList(list);
      return;
    }

    const remove = target.closest('[data-list-remove]');
    if (remove) {
      const list = remove.closest<HTMLElement>('[data-list-field]')!;
      remove.closest('[data-list-row]')?.remove();
      syncList(list);
      onChange();
    }
  });
}