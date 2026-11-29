import { applyConditions } from './conditions';
import { createRecalc } from './calculate';
import { renderPreview } from './render';
import type { FormApi } from './form';

// jedna kolejność odświeżania: wyliczenia → widoczność pól → treść kartki
export function createUpdate(form: FormApi): () => void {
  const recalc = createRecalc(form);

  return () => {
    recalc();
    applyConditions(form);
    renderPreview(form);
  };
}