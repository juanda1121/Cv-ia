// =====================================================================
//  SERVIDOR LOCAL SOLO PARA PRUEBAS (no se usa en Vercel).
//  Ejecuta el mismo api/chat.js que usa Vercel, sin necesitar la
//  herramienta "vercel". Se arranca con:  npm run api
//  La página (npm run dev) le manda las preguntas a este servidor.
// =====================================================================

import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.API_PORT) || 3001;
const MAX_BODY = 100_000; // bytes

// Lee .env.local y .env sin instalar nada. Lo que ya esté definido en el sistema tiene prioridad.
function loadEnv(file) {
  const p = path.join(root, file);
  if (!existsSync(p)) return false;
  const text = readFileSync(p, 'utf8').replace(/^﻿/, ''); // quita la marca BOM de Windows
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    const quoted =
      (value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"));
    if (quoted && value.length >= 2) value = value.slice(1, -1);
    if (process.env[key] === undefined) process.env[key] = value;
  }
  return true;
}

loadEnv('.env.local');
loadEnv('.env');

// El handler se importa después de cargar las claves.
const { default: handler } = await import('./api/chat.js');

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (pathname !== '/api/chat') {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Aquí solo existe /api/chat');
  }

  // Le damos a la respuesta los mismos métodos que usa Vercel: res.status(...).json(...)
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
    return res;
  };

  // Lee el cuerpo de la petición y lo deja en req.body, como en Vercel.
  const chunks = [];
  let size = 0;
  let tooBig = false;
  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) {
        tooBig = true; // se sigue leyendo para no cortar la conexión, pero ya no se guarda
        continue;
      }
      chunks.push(chunk);
    }
  } catch {
    return res.status(400).json({ reply: 'No pude leer la pregunta.' });
  }
  if (tooBig) return res.status(413).json({ reply: 'El mensaje es demasiado largo.' });
  try {
    const raw = Buffer.concat(chunks).toString('utf8');
    req.body = raw ? JSON.parse(raw) : {};
  } catch {
    req.body = {};
  }

  try {
    await handler(req, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.status(500).json({ reply: 'Error interno del servidor local.' });
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nEl puerto ${PORT} ya está en uso. Cierra la otra terminal del backend, o usa otro puerto.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\nBackend local listo en http://localhost:${PORT}/api/chat`);
  console.log('El chat responde con los datos del CV y no necesita claves de IA.');
  console.log('Deja esta terminal abierta mientras pruebas. Para detenerlo: Ctrl + C\n');
});
