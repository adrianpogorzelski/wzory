import type { FormApi } from './form';

const INPUTS = 'input:not([type="radio"]):not([type="checkbox"]):not([data-optional]):not(:disabled)';

// puste pola z czytelną nazwą (grupa: etykieta)
export function missingFields(form: FormApi) {
  return [...form.el.querySelectorAll<HTMLInputElement>(INPUTS)]
    .filter((input) => {
      if (input.value.trim()) return false;
      if ('listItem' in input.dataset) {
        // lista: brakuje tylko wtedy, gdy puste są wszystkie jej pozycje
        const same = [...form.el.querySelectorAll<HTMLInputElement>(`input[name="${input.name}"]`)];
        return input === same[0] && same.every((i) => !i.value.trim());
      }
      return true;
    })
    .map((input) => {
      const group = input.closest('fieldset')?.querySelector('legend')?.textContent?.trim();
      const name =
        input.closest('label, [data-list-field]')?.querySelector('.label-text')?.textContent?.trim() ?? input.name;
      return { input, label: group ? `${group}: ${name}` : name };
    });
}

// przycisk druku: przy brakach pokazuje okno z pytaniem
export function setupMissingDialog(form: FormApi) {
  const dialog = document.getElementById('missing-dialog') as HTMLDialogElement | null;
  const list = document.getElementById('missing-list') as HTMLUListElement | null;

  document.getElementById('print-btn')?.addEventListener('click', () => {
    const missing = missingFields(form);
    if (!missing.length || !dialog || !list) {
      window.print();
      return;
    }

    list.replaceChildren(
      ...missing.map((m) => {
        const li = document.createElement('li');
        li.textContent = m.label;
        return li;
      })
    );
    dialog.showModal();
  });

  document.getElementById('missing-fill')?.addEventListener('click', () => {
    dialog?.close();
    missingFields(form)[0]?.input.focus();
  });

  document.getElementById('missing-print')?.addEventListener('click', () => {
    dialog?.close();
    window.print();
  });
}