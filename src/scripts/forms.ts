/**
 * Validation and submission for enquiry and application forms.
 * Success is only ever shown after the configured endpoint returns a 2xx status.
 */
type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;
const RESUME = /\.(pdf|docx?)$/i;

function validate(control: Control): string {
  const label = control.name;

  if (control instanceof HTMLInputElement && control.type === 'checkbox') {
    return control.required && !control.checked ? 'Please confirm to continue.' : '';
  }

  if (control instanceof HTMLInputElement && control.type === 'file') {
    const file = control.files?.[0];
    if (!file) return control.required ? 'Please attach your resume.' : '';
    if (!RESUME.test(file.name)) return 'Please use a PDF, DOC or DOCX file.';
    if (file.size > Number(control.dataset.maxBytes)) return 'The file is larger than 5 MB.';
    if (file.size === 0) return 'That file is empty.';
    return '';
  }

  const value = control.value.trim();
  if (!value) {
    if (!control.required) return '';
    return label === 'position' ? 'Please select a position.' : `Please enter your ${label}.`;
  }
  if (control.type === 'email' && !EMAIL.test(value)) return 'Please enter a valid email address.';
  if (control.type === 'tel' && !PHONE.test(value)) return 'Please enter a valid phone number.';
  return '';
}

function setupForm(form: HTMLFormElement) {
  const endpoint = form.dataset.endpoint ?? '';
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const controls = Array.from(
    form.querySelectorAll<Control>(
      'input:not([name="website"]):not([name="botcheck"]):not([type="hidden"]), textarea, select',
    ),
  );

  form.noValidate = true;
  submit.disabled = false;

  const report = (message: string, tone: 'info' | 'warning' | 'error', focus = true) => {
    status.dataset.tone = tone;
    status.textContent = message;
    if (focus) status.focus({ preventScroll: false });
  };

  const check = (control: Control) => {
    const message = validate(control);
    const target = form.querySelector<HTMLElement>(`[data-error-for="${control.name}"]`);
    if (target) target.textContent = message;
    if (message) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    return !message;
  };

  controls.forEach((control) => {
    control.addEventListener('blur', () => {
      if (control.value && control.type !== 'file') check(control);
    });
    control.addEventListener('input', () => {
      if (control.hasAttribute('aria-invalid')) check(control);
    });
    control.addEventListener('change', () => {
      if (control.type === 'file' || control.hasAttribute('aria-invalid')) check(control);
    });
  });

  // Resume drop zone
  const zone = form.querySelector<HTMLElement>('[data-dropzone]');
  const fileInput = zone?.querySelector<HTMLInputElement>('input[type="file"]');
  const fileName = zone?.querySelector<HTMLElement>('[data-file-name]');
  const emptyLabel = fileName?.textContent ?? '';
  if (zone && fileInput && fileName) {
    const showName = () => (fileName.textContent = fileInput.files?.[0]?.name ?? emptyLabel);
    fileInput.addEventListener('change', showName);
    // The input covers the zone, so native drop handling does the file transfer.
    ['dragenter', 'dragover'].forEach((type) =>
      zone.addEventListener(type, () => zone.setAttribute('data-dragging', '')),
    );
    ['dragleave', 'drop'].forEach((type) =>
      zone.addEventListener(type, () => zone.removeAttribute('data-dragging')),
    );
    form.addEventListener('reset', () => (fileName.textContent = emptyLabel));
  }

  // Prefill the subject, e.g. /contact/?subject=Biochar
  const subject = form.querySelector<HTMLInputElement>('input[name="subject"]');
  const requested = new URLSearchParams(window.location.search).get('subject');
  if (subject && requested) subject.value = requested.slice(0, 160);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';

    const invalid = controls.filter((control) => !check(control));
    if (invalid.length > 0) {
      invalid[0]!.focus();
      report(
        invalid.length === 1 ? 'Please correct the highlighted field.' : `Please correct the ${invalid.length} highlighted fields.`,
        'error',
        false,
      );
      return;
    }

    // Silently ignore automated submissions that filled the honeypot.
    if (form.querySelector<HTMLInputElement>('input[name="website"]')?.value) return;

    if (!endpoint) {
      report(
        'Not sent. Your entries look complete, but this form is not connected to a backend yet, so nothing has been delivered.',
        'warning',
      );
      return;
    }

    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    report('Sending…', 'info', false);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(30000),
      });
      // Form services such as Web3Forms report failures as { success: false, message }.
      const result: { success?: boolean; message?: string } | null = await response.json().catch(() => null);
      if (!response.ok || result?.success === false) {
        throw new Error(result?.message ?? `Request failed with status ${response.status}`);
      }
      form.reset();
      report(form.dataset.success ?? 'Sent.', 'info');
    } catch {
      report('Sorry, your message could not be sent. Your entries are still here, so please try again shortly.', 'error');
    } finally {
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry-form]').forEach(setupForm);
}
