// Store settings. Values come from environment variables (.env) with sensible defaults.
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const env = process.env;
const num = (v, d) => (v !== undefined && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : d);

export const config = {
  port: num(env.PORT, 3000),
  isProd: env.NODE_ENV === 'production',
  dataDir: env.DATA_DIR || fileURLToPath(new URL('../data/', import.meta.url)),

  shop: {
    whatsappNumber: (env.WHATSAPP_NUMBER || '918527810632').replace(/\D/g, ''),
    email: env.STORE_EMAIL || 'adirudra.info@gmail.com',
    maxQtyPerItem: 10
  },

  admin: {
    password: env.ADMIN_PASSWORD || '',
    // A random secret means sessions reset on restart; set SESSION_SECRET to keep them.
    sessionSecret: env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    sessionHours: 12
  }
};
