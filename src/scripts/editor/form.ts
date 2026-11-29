import { guessGender, type Gender } from '../../utils/inflect';

export interface FormApi {
  el: HTMLFormElement;
  field: (name: string) => HTMLInputElement | null;
  read: (name: string) => string;
  setValue: (name: string, value: string) => void;
  genderOf: (id: string) => Gender | null;
}

export function createFormApi(el: HTMLFormElement): FormApi {
  const field = (name: string) => el.elements.namedItem(name) as HTMLInputElement | null;

  // wartość pola: radio → wybrana opcja, checkbox → 'yes' / 'no', reszta → tekst
  function read(name: string): string {
    const found = el.elements.namedItem(name);
    if (!found) return '';
    if (found instanceof RadioNodeList) return found.value;
    const input = found as HTMLInputElement;
    return input.type === 'checkbox' ? (input.checked ? 'yes' : 'no') : input.value;
  }

  function setValue(name: string, value: string) {
    const found = el.elements.namedItem(name);
    if (!found) return;
    if (found instanceof RadioNodeList) {
      found.forEach((node) => {
        const radio = node as HTMLInputElement;
        if (radio.type === 'radio') radio.checked = radio.value === value;
      });
    } else {
      (found as HTMLInputElement).value = value;
    }
  }

  // płeć wybrana ręcznie albo odgadnięta z imienia; null, gdy jeszcze nic nie wiadomo
  function genderOf(id: string): Gender | null {
    const chosen = field(`${id}__gender`)?.value as Gender | '' | undefined;
    if (chosen) return chosen;
    const name = field(id)?.value.trim();
    return name ? guessGender(name) : null;
  }

  return { el, field, read, setValue, genderOf };
}

// wartości domyślne: data-default="today" (lokalna data)
export function applyDefaults(el: HTMLFormElement) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  el.querySelectorAll<HTMLInputElement>('input[data-default="today"]').forEach((input) => {
    if (!input.value) input.value = today;
  });
}   