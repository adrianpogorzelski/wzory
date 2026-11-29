import { applyDefaults, createFormApi } from './form';
import { rememberFallbacks } from './render';
import { createUpdate } from './update';
import { setupLists } from './lists';
import { setupMissingDialog } from './missing';
import { setupPrintBlanks } from './blanks';
import { setupFit } from './fit';
import { setupDrawer } from './drawer';

// awaria jednego modułu nie może zablokować pozostałych
function safely(name: string, fn: () => void) {
  try {
    fn();
  } catch (error) {
    console.error(`[editor] ${name}:`, error);
  }
}

const formEl = document.getElementById('document-form') as HTMLFormElement | null;

if (formEl) {
  const form = createFormApi(formEl);

  applyDefaults(formEl);
  rememberFallbacks();

  const update = createUpdate(form);
  formEl.addEventListener('input', update);
  formEl.addEventListener('change', update);

  // stan początkowy: od razu oraz po przywróceniu wartości przez przeglądarkę
  safely('update', update);
  window.addEventListener('pageshow', update);

  safely('lists', () => setupLists(form, update));
  safely('missing', () => setupMissingDialog(form));
  safely('blanks', () => setupPrintBlanks(form, update));
  safely('fit', setupFit);
  safely('drawer', setupDrawer);
}