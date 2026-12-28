// Store settings edited from Admin > Settings: contact details and order limits. Values from .env / config.js are the starting defaults;
// anything saved in the admin is stored in data/settings.json and takes precedence.
// Saved settings are applied to the shared `config` object, so pricing and checkout use
// them straight away (no restart needed).
import { readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { config } from './config.js';

class SettingsError extends Error {
  constructor(field, message) { super(message); this.field = field; }
}

const int = (v, field, min, max, label) => {
  const n = Number(v);
  if (v === '' || v === null || !Number.isFinite(n) || !Number.isInteger(n) || n < min || n > max) {
    throw new SettingsError(field, `${label} must be a whole number from ${min.toLocaleString('en-IN')} to ${max.toLocaleString('en-IN')}.`);
  }
  return n;
};

/** Returns { value } or { error, field }. */
export function validateSettings(input) {
  try {
    const src = input && typeof input === 'object' ? input : {};
    const out = {
      maxQtyPerItem: int(src.maxQtyPerItem, 'maxQtyPerItem', 1, 100, 'Maximum quantity'),
      whatsappNumber: '',
      email: ''
    };

    let wa = String(src.whatsappNumber ?? '').replace(/\D/g, '');
    if (wa.length === 10) wa = `91${wa}`; // a plain Indian mobile number
    if (wa && (wa.length < 11 || wa.length > 15)) throw new SettingsError('whatsappNumber', 'Enter a mobile number with country code, e.g. 91 98765 43210.');
    out.whatsappNumber = wa;

    const email = String(src.email ?? '').trim().toLowerCase();
    if (email && (email.length > 150 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email))) throw new SettingsError('email', 'Enter a valid email address.');
    out.email = email;

    return { value: out };
  } catch (err) {
    if (err instanceof SettingsError) return { error: err.message, field: err.field };
    throw err;
  }
}

// Current values as the admin sees them (taken from config, which holds the .env defaults).
function fromConfig() {
  const { maxQtyPerItem, whatsappNumber, email } = config.shop;
  return { maxQtyPerItem, whatsappNumber, email };
}

function apply(s) {
  Object.assign(config.shop, {
    maxQtyPerItem: s.maxQtyPerItem, whatsappNumber: s.whatsappNumber, email: s.email
  });
}

export function createSettingsStore(dataDir) {
  const file = path.join(dataDir, 'settings.json');
  let current = null; // null = nothing saved yet, so the .env defaults apply
  let queue = Promise.resolve();

  return {
    async load() {
      let stored;
      try { stored = JSON.parse(await readFile(file, 'utf8')); } catch { return; } // no file: keep .env defaults
      const v = validateSettings(stored);
      if (v.error) { console.warn(`settings.json: ${v.error} (${v.field}); using .env defaults.`); return; }
      current = v.value;
      apply(current);
    },
    get: () => current || fromConfig(),
    async save(next) {
      current = next;
      apply(current);
      queue = queue.then(async () => {
        const tmp = `${file}.${process.pid}.tmp`;
        await writeFile(tmp, JSON.stringify(current, null, 2) + '\n');
        await rename(tmp, file);
      });
      await queue;
      return current;
    }
  };
}
