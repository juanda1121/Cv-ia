import assert from 'node:assert/strict';
import test from 'node:test';
import { answerFromCV } from './answers.js';

test('answers the four suggested CV topics from profile data', () => {
  assert.match(answerFromCV('¿Qué experiencia tienes?'), /Comunicacion Claro S\.A\.S/);
  assert.match(answerFromCV('¿Por qué deberíamos contratarte?'), /responsable/);
  assert.match(answerFromCV('¿Qué estudios tienes?'), /SENA/);
  assert.match(answerFromCV('¿Qué tecnologías manejas?'), /Frontend/);
});

test('matches accented questions and combines multiple CV topics', () => {
  const reply = answerFromCV('¿Dónde vives y qué formación tienes?');
  assert.match(reply, /Santa rosa de Cabal/);
  assert.match(reply, /SENA/);
});

test('does not invent answers for topics missing from the CV', () => {
  assert.match(answerFromCV('¿Cuál es tu color favorito?'), /No encontré ese tema/);
});
