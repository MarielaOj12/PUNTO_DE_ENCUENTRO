'use strict';
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const env = {
  port: Number(process.env.PORT || 4000),
  production: process.env.NODE_ENV === 'production',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'punto_de_encuentro',
    waitForConnections: true,
    connectionLimit: 10,
    decimalNumbers: true,
    dateStrings: true
  },
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:4200,http://127.0.0.1:4200').split(',').map(x=>x.trim()).filter(Boolean),
  jwtSecret: process.env.JWT_SECRET || '',
  ollamaUrl: (process.env.OLLAMA_URL || 'http://127.0.0.1:11434').replace(/\/$/, ''),
  ollamaModel: process.env.OLLAMA_MODEL || 'gemma3:1b',
  ollamaTimeout: Math.min(120000, Math.max(5000, Number(process.env.OLLAMA_TIMEOUT_MS) || 60000))
};
if (env.jwtSecret.length < 32 || env.jwtSecret === 'REEMPLAZAR_POR_SECRETO_ALEATORIO') {
  throw new Error('Falta JWT_SECRET seguro. Ejecuta npm run setup en backend.');
}
module.exports = env;
