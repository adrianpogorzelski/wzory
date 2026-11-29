import { calculators } from '../../utils/calculators';
import type { FormApi } from './form';

// kalkulator dokumentu (frontmatter: calculator → data-calculator na formularzu)
export function createRecalc(form: FormApi): () => void {
  const name = form.el.dataset.calculator;
  const calculator = name ? calculators[name] : undefined;
  if (!calculator) return () => {};

  return () => {
    const result = calculator(form.read);

    for (const [field, value] of Object.entries(result.set ?? {})) {
      form.setValue(field, value);
    }
    for (const [output, text] of Object.entries(result.output ?? {})) {
      const el = form.el.querySelector<HTMLElement>(`[data-output="${output}"]`);
      if (el) el.textContent = text;
    }
  };
}