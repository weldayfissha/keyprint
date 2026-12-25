// Set the shop's rate here, in Ethiopian birr per linear meter of 60 cm film.
const pricePerMeter = 1999;

const { t } = window.i18n;
const byId = (id) => document.getElementById(id);
const length = byId('length');
const quantity = byId('quantity');
const total = byId('total');
const estimateDetails = byId('estimate-details');
const form = byId('order-form');
const status = byId('order-status');
const rate = new Intl.NumberFormat('en-ET', { maximumFractionDigits: 2 });
const money = new Intl.NumberFormat('en-ET', { maximumFractionDigits: 2 });
const image = byId('transfer-image');
const hideBrokenImage = () => { image.hidden = true; };
image.addEventListener('error', hideBrokenImage);
if (image.complete && !image.naturalWidth) hideBrokenImage();

// Errors and the status line are kept as translation keys so they can be redrawn in the other language.
const errors = new Map();
function showError(field, key) {
  errors.set(field, key);
  byId(`${field.id}-error`).textContent = key ? t(key) : '';
  if (key) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !key;
}

function getEstimate() {
  const meters = length.valueAsNumber;
  const copies = quantity.valueAsNumber;
  const cost = meters * copies * pricePerMeter;
  const lengthValid = showError(length, length.validity.valid && Number.isFinite(meters)
    ? '' : 'error.length');
  const quantityValid = showError(quantity, quantity.validity.valid && Number.isSafeInteger(copies)
    ? (lengthValid && !Number.isFinite(cost) ? 'error.tooLarge' : '')
    : 'error.quantity');
  const estimate = lengthValid && quantityValid
    ? { meters, copies, cost } : null;
  const currency = document.createElement('small');
  currency.textContent = t('estimate.currency');
  total.replaceChildren(`${estimate ? money.format(cost) : '—'} `, currency);
  estimateDetails.textContent = estimate
    ? t(copies === 1 ? 'estimate.detailsOne' : 'estimate.detailsMany', {
      meters: rate.format(meters), copies: rate.format(copies), rate: rate.format(pricePerMeter),
    })
    : t('estimate.rate', { rate: rate.format(pricePerMeter) });
  return estimate;
}

let statusKey = 'status.default';
function setStatus(key) {
  statusKey = key;
  const text = t(key);
  if (status.textContent !== text) status.textContent = text;
}
const resetStatus = () => setStatus('status.default');
[length, quantity].forEach((field) => field.addEventListener('input', () => {
  getEstimate();
  resetStatus();
}));
getEstimate();

const name = byId('customer-name');
const phone = byId('phone');
const email = byId('email');
const fabric = byId('fabric');
const normalizePhone = (value) => value.trim().replace(/[\s-]/g, '');
const rules = new Map([
  [name, () => name.value.trim() ? '' : 'error.name'],
  [phone, () => /^\+251[1-9]\d{8}$/.test(normalizePhone(phone.value)) ? '' : 'error.phone'],
  [email, () => email.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'error.email'],
  [fabric, () => fabric.value ? '' : 'error.fabric'],
]);

rules.forEach((check, field) => {
  field.addEventListener('blur', () => {
    if (field.value || field.hasAttribute('aria-invalid')) showError(field, check());
  });
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) showError(field, check());
  });
});
form.addEventListener('input', resetStatus);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalid = [];
  rules.forEach((check, field) => {
    if (!showError(field, check())) invalid.push(field);
  });
  if (invalid.length) {
    setStatus('status.checkFields');
    invalid[0].focus();
    return;
  }
  const estimate = getEstimate();
  if (!estimate) {
    setStatus('status.checkEstimate');
    (length.getAttribute('aria-invalid') === 'true' ? length : quantity).focus();
    return;
  }
  const request = [
    t('file.title'),
    t('file.name', { value: name.value.trim() }),
    t('file.phone', { value: normalizePhone(phone.value) }),
    t('file.email', { value: email.value.trim() }),
    t('file.fabric', { value: fabric.selectedOptions[0].textContent }),
    t('file.ready', { value: t(form.elements.namedItem('fileReady').checked ? 'file.yes' : 'file.no') }),
    t('file.length', { value: rate.format(estimate.meters) }),
    t('file.quantity', { value: rate.format(estimate.copies) }),
    t('file.total', { value: money.format(estimate.cost) }),
    t('file.note'),
  ].join('\n');
  const url = URL.createObjectURL(new Blob([request], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'press-lab-order-request.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setStatus('status.done');
});
form.querySelector('button[type="submit"]').disabled = false;

document.addEventListener('i18n:change', () => {
  getEstimate();
  rules.forEach((check, field) => {
    if (errors.get(field)) showError(field, errors.get(field));
  });
  setStatus(statusKey);
});
