/**
 * Progressive enhancement for forms marked with [data-form]:
 * - friendly inline error messages (instead of the browser's pop-ups)
 * - focus moves to the first problem on submit
 * - background submission to Netlify Forms or Web3Forms (whichever the form was
 *   built for: see data-form-provider and src/lib/forms.ts), with a success or
 *   error message
 *
 * In `npm run dev` there's no provider to receive the form, so submissions are
 * simulated and logged to the browser console instead.
 */

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const FIELD_SELECTOR =
  'input:not([type=hidden]):not([name=bot-field]):not([name=botcheck]), select, textarea';

function errorMessage(field: FieldElement): string {
  const name = field.dataset['errorName'] ?? 'this field';
  const { validity } = field;

  if (validity.valueMissing) {
    return field instanceof HTMLSelectElement ? `Please choose ${name}.` : `Please enter ${name}.`;
  }
  if (validity.typeMismatch && field.type === 'email') {
    return 'Please enter an email address in the format name@example.com.';
  }
  if (validity.rangeUnderflow && field.type === 'date') {
    return 'Please choose today or a later date.';
  }
  if (validity.rangeOverflow && field.type === 'date') {
    return 'Please choose a date within the next three months.';
  }
  if (validity.tooLong) return `Please shorten ${name}.`;
  if (validity.patternMismatch) return `Please check ${name}.`;
  return field.validationMessage;
}

function showError(field: FieldElement): boolean {
  const errorId = field
    .getAttribute('aria-describedby')
    ?.split(' ')
    .find((id) => id.endsWith('-error'));
  const errorEl = errorId ? document.getElementById(errorId) : null;
  const valid = field.checkValidity();

  field.setAttribute('aria-invalid', String(!valid));
  if (errorEl) {
    errorEl.textContent = valid ? '' : errorMessage(field);
    errorEl.hidden = valid;
  }
  return valid;
}

function toBody(form: HTMLFormElement): string {
  const params = new URLSearchParams();
  for (const [key, value] of new FormData(form)) {
    if (typeof value === 'string') params.append(key, value);
  }
  return params.toString();
}

/** Netlify Forms: URL-encoded POST to the page's own site. */
async function submitToNetlify(form: HTMLFormElement): Promise<void> {
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: toBody(form),
  });
  if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
}

/** Web3Forms: JSON POST to their API, which replies with { success: true } when it works. */
async function submitToWeb3Forms(form: HTMLFormElement): Promise<void> {
  const data: Record<string, string> = {};
  for (const [key, value] of new FormData(form)) {
    if (typeof value === 'string') data[key] = value;
  }
  delete data['redirect']; // only for submissions without JavaScript

  const response = await fetch(form.action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  const result: unknown = await response.json().catch(() => null);
  const succeeded =
    typeof result === 'object' && result !== null && 'success' in result && result.success === true;
  if (!response.ok || !succeeded) throw new Error(`Form submission failed: ${response.status}`);
}

function sendForm(form: HTMLFormElement): Promise<void> {
  return form.dataset['formProvider'] === 'web3forms'
    ? submitToWeb3Forms(form)
    : submitToNetlify(form);
}

export function enhanceForm(form: HTMLFormElement): void {
  const fields = Array.from(form.querySelectorAll<FieldElement>(FIELD_SELECTOR));
  const submit = form.querySelector<HTMLButtonElement>('[data-form-submit]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');

  // We show our own messages, so switch off the browser's pop-ups.
  form.noValidate = true;

  const setStatus = (state: 'success' | 'error' | '', message: string): void => {
    if (!status) return;
    status.dataset['state'] = state;
    status.textContent = message;
    if (message) status.focus();
  };

  // Once a field has shown an error, re-check it as the visitor types.
  for (const field of fields) {
    const recheck = (): void => {
      if (field.getAttribute('aria-invalid') === 'true') showError(field);
    };
    field.addEventListener('input', recheck);
    field.addEventListener('change', recheck);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('', '');

    const invalid = fields.filter((field) => !showError(field));
    if (invalid.length > 0) {
      invalid[0]?.focus();
      return;
    }

    const originalLabel = submit?.textContent ?? '';
    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Sending…';
    }

    try {
      if (import.meta.env.DEV) {
        console.info(
          '[forms] Dev mode: simulated submission',
          Object.fromEntries(new FormData(form)),
        );
        await new Promise((resolve) => setTimeout(resolve, 600));
      } else {
        await sendForm(form);
      }

      form.reset();
      for (const field of fields) field.removeAttribute('aria-invalid');
      form.dispatchEvent(new Event('form:reset'));
      const successText = form.querySelector('[data-form-success-text]')?.textContent?.trim();
      setStatus('success', successText || 'Thank you. Your message has been sent.');
    } catch (error) {
      console.error(error);
      setStatus(
        'error',
        'Sorry, something went wrong and your message wasn’t sent. Please try again, or call or email us instead.',
      );
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = originalLabel;
      }
    }
  });
}

export function initForms(): void {
  for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
    enhanceForm(form);
  }
}
